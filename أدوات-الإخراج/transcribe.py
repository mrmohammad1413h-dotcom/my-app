import whisper, json, sys
m = whisper.load_model("medium")
r = m.transcribe(sys.argv[1], language="ar", word_timestamps=True, verbose=False,
                 initial_prompt="كان خلقه القرآن. الحلم والأناة وكظم الغيظ. قال رسول الله صلى الله عليه وسلم.")
json.dump(r, open(sys.argv[2], "w"), ensure_ascii=False, indent=1)
print("OK", len(r["segments"]))
