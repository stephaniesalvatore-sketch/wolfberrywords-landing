// WolfberryWords Installer
// 1. Open Scriptable and tap +
// 2. Paste this entire script into the new file
// 3. Tap the Run button (the triangle at the bottom)
// 4. WolfberryWords will appear in your script list automatically

const url = "https://raw.githubusercontent.com/stephaniesalvatore-sketch/wolfberrywords-widget/refs/heads/main/WolfberryWords.js";

try {
  const req = new Request(url);
  const code = await req.loadString();
  const fm = FileManager.iCloud();
  fm.writeString(fm.documentsDirectory() + "/WolfberryWords.js", code);

  const alert = new Alert();
  alert.title = "WolfberryWords Installed!";
  alert.message = "Go to your home screen, long-press, tap Edit, tap Add Widget, search Scriptable, swipe left to the rectangle shape, tap Add Widget, then tap the widget and select WolfberryWords and Run Script.";
  alert.addAction("Got it!");
  await alert.present();

} catch(e) {
  const alert = new Alert();
  alert.title = "Something went wrong";
  alert.message = "Please DM @WolfberryWords on Instagram for help. Error: " + e.message;
  alert.addAction("OK");
  await alert.present();
}
