// WolfberryWords Installer
// 1. Open Scriptable and tap +
// 2. Paste this entire script
// 3. Name it Install WolfberryWords
// 4. Tap Run (the triangle button)

const url = "https://raw.githubusercontent.com/stephaniesalvatore-sketch/wolfberrywords-widget/refs/heads/main/WolfberryWords.js";

try {
  const req = new Request(url);
  const code = await req.loadString();
  
  // Save as WolfberryWordsNew so we don't overwrite existing script
  const fm = FileManager.iCloud();
  const path = fm.documentsDirectory() + "/WolfberryWordsNew.js";
  fm.writeString(path, code);
  
  const alert = new Alert();
  alert.title = "Success!";
  alert.message = "WolfberryWordsNew installed. First 50 chars: " + code.substring(0, 50);
  alert.addAction("OK");
  await alert.present();
  
} catch(e) {
  const alert = new Alert();
  alert.title = "Error";
  alert.message = e.message;
  alert.addAction("OK");
  await alert.present();
}
