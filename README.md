Brian Ribeiro 
Z23638146

What I've learned:
This lab taught a lot about API's and how to use them. It was a little difficult
as I haven't ever really worked with API's before, but I got used to it.
 The website is dynamic, featuring a photo gallery, and a notice on top of
 the page announcing the amount of screenshots left. I liked the simplicity
 yet usefullness of the site, as I may actually use it in my freetime.

 <p align="center">
  <img src="lab4demo.gif" width="600" alt="App Demo">
</p>

  Required Features
[x] Customizable Query Parameters: Users can modify at least three parameters (URL, width, height, format, etc.) to customize their website screenshots.

[x] Dynamic Screenshot Generation: The app makes real-time API calls to the ApiFlash API using async/await and displays the resulting image instantly.

[x] Query Status Tracker: A dedicated section displays the exact API query string being assembled based on user input, providing real-time feedback.

[x] Screenshot Gallery: All successfully generated screenshots are saved to a persistent session gallery, allowing users to view a history of their work.

[x] Input Validation & Defaults: Includes robust error handling to ensure a URL is provided and automatically applies professional default settings (1080p, no ads) for any empty fields.

 Stretch Features
[x] Real-time API Quota Monitor: Integrated the ApiFlash Quota endpoint to display the number of remaining API calls dynamically.

[x] Automatic Quota Updates: The quota status refreshes automatically after every successful screenshot and on initial page load using useEffect.

[x] Responsive Flexbox Layout: Utilized a modern CSS design with Flexbox to ensure the form, query display, and screenshot gallery are fully responsive.

[x] Persistent Gallery View: Users can scroll through and compare all images generated during their current session.

