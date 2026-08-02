import requests
import re
import time

PEXELS_API_KEY = "mjMuY7fFcKY11Jjw45HXu3Dh4BRwfF5MyoboFtL1fkId5ZxMuk4kOI14"
GEMINI_API_KEY = "AQ.Ab8RN6JvqwO8-q5iYfVZSqtPhrTV9UcDsOdr2cTwURMnnTVRWw"

CAMPAIGNS_FILE = "src/data/campaigns.ts"

def get_search_term(step_text, step_title):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
    prompt = f"Give me ONE short stock video search phrase (2-4 words, no punctuation) that visually matches this story moment. Title: {step_title}. Text: {step_text}. Reply with ONLY the search phrase, nothing else."
    payload = {"contents": [{"parts": [{"text": prompt}]}]}
    r = requests.post(url, json=payload)
    r.raise_for_status()
    result = r.json()
    return result["candidates"][0]["content"]["parts"][0]["text"].strip()

def get_pexels_video(search_term):
    url = "https://api.pexels.com/videos/search"
    headers = {"Authorization": PEXELS_API_KEY}
    params = {"query": search_term, "per_page": 1, "orientation": "portrait"}
    r = requests.get(url, headers=headers, params=params)
    r.raise_for_status()
    data = r.json()
    if not data["videos"]:
        return None
    video = data["videos"][0]
    files = sorted(video["video_files"], key=lambda f: f.get("width", 0))
    for f in files:
        if f.get("width", 0) <= 720:
            return f["link"]
    return files[0]["link"]

def main():
    with open(CAMPAIGNS_FILE, "r", encoding="utf-8") as f:
        content = f.read()

    step_pattern = re.compile(
        r"(id: '(\w+)',\s*title: '([^']+)',\s*text: '([^']+)',)"
    )

    matches = list(step_pattern.finditer(content))
    print(f"Found {len(matches)} story steps.")

    results = []
    for i, match in enumerate(matches):
        step_id, title, text = match.group(2), match.group(3), match.group(4)
        print(f"[{i+1}/{len(matches)}] Processing step: {step_id}")
        time.sleep(5)
        try:
            search_term = get_search_term(text, title)
            print(f"  Search term: {search_term}")
            video_url = get_pexels_video(search_term)
            if video_url:
                print(f"  Found video: {video_url}")
                results.append((match.end(1), video_url))
            else:
                print(f"  No video found for: {search_term}")
        except Exception as e:
            print(f"  Error on step {step_id}: {e}")

    # Insert from the END of the file backwards so earlier positions never shift
    results.sort(key=lambda r: r[0], reverse=True)

    new_content = content
    for insert_point, video_url in results:
        video_line = f"\n        videoUrl: '{video_url}',"
        new_content = new_content[:insert_point] + video_line + new_content[insert_point:]

    with open(CAMPAIGNS_FILE, "w", encoding="utf-8") as f:
        f.write(new_content)

    print("Done. campaigns.ts updated with videoUrl fields.")

if __name__ == "__main__":
    main()
