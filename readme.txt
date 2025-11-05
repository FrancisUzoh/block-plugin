=== Newsletter Subscription ===
Contributors:      The WordPress Contributors
Tags:              block
Tested up to:      6.7
Stable tag:        0.1.0
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

Example block scaffolded with Create Block tool.

== Description ==

This is the long description. No limit, and you can use Markdown (as well as in the following sections).

For backwards compatibility, if this section is missing, the full length of the short description will be used, and
Markdown parsed.

== Installation ==

This section describes how to install the plugin and get it working.

e.g.

1. Upload the plugin files to the `/wp-content/plugins/newsletter-subscription` directory, or install the plugin through the WordPress plugins screen directly.
1. Activate the plugin through the 'Plugins' screen in WordPress


== Frequently Asked Questions ==

= A question that someone might have =

An answer to that question.

= What about foo bar? =

Answer to foo bar dilemma.

== Screenshots ==

1. This screen shot description corresponds to screenshot-1.(png|jpg|jpeg|gif). Note that the screenshot is taken from
the /assets directory or the directory that contains the stable readme.txt (tags or trunk). Screenshots in the /assets
directory take precedence. For example, `/assets/screenshot-1.png` would win over `/tags/4.3/screenshot-1.png`
(or jpg, jpeg, gif).
2. This is the second screen shot

== Changelog ==

= 0.1.0 =
* Release

== Arbitrary section ==

You may provide arbitrary sections, in the same format as the ones above. This may be of use for extremely complicated
plugins where more information needs to be conveyed that doesn't fit into the categories of "description" or
"installation." Arbitrary sections will be shown below the built-in sections outlined above.
-------------------------------------------------------------------------------------------------------------------------
For this project:


## Host Computer Setup

1. **Install Node.js**  
   Download and install Node.js from [https://nodejs.org](https://nodejs.org).

2. **Install Docker**  
   Download and install Docker Desktop from [https://www.docker.com](https://www.docker.com).

---

## WordPress Environment Setup

1. Open your terminal in the plugin folder:
C:\Users\franc\eclerx-task\newsletter\newsletter-subscription>


2. Install `@wordpress/env` globally **inside the Docker terminal**:
npm -g install @wordpress/env


3. Upload your **plugin ZIP file** to your WordPress `wp-content/plugins` directory.

4. Start the WordPress environment:
wp-env start


5. Build and start your plugin:
	npm start 
	npm run build


6. Open your browser and visit:
http://localhost:8888/


7. Log in with the following test credentials:
Username: admin Password: password

8. Make sure .htacess is in the file and mod_rewrite is swtiched on.

9. Set Permalinks to post name or custom structure
---

## 📧 Sending Emails with MailHog

1. **Install MailHog** on the host computer.  
If not installed, pull it via Docker:
docker pull mailhog/mailhog


2. **Verify that MailHog is running:**
docker ps -a | findstr mailhog


3. **Start MailHog (if not running):**
docker start mailhog


---

## ⚠️ MailHog uses port 8026 and 1026

If you encounter port conflicts (e.g., 8025 or 1025 in use):

1. Change to available ports when running MailHog:
docker run -d -p :1025 -p :8025 --name mailhog mailhog/mailhog


2. Verify it’s running:
docker ps -a | findstr mailhog


3. Example (working setup with changed ports):
docker run -d --name mailhog -p 1026:1025 -p 8026:8025 mailhog/mailhog


4. Start Docker if not already running.

5. Visit the MailHog Web UI:
http://localhost:8026


---

## 🧠 Final Steps (Inside Docker for WordPress)

Run these commands inside your Docker WordPress environment:
wp-env start 
npm start 
npm run build
