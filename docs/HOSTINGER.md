# LoadWindow on Hostinger PHP/HTML hosting

This project is a React frontend compiled to HTML, CSS, JavaScript and images. It works on a regular Custom PHP/HTML website; no PHP conversion, Node.js runtime, database or managed web-app slot is needed. You still need an active web hosting plan with an available regular website allowance. Buying a domain alone does not supply hosting.

## Repository branches

- `main`: source code, original artwork, design documents, tests and QA evidence. Do not deploy this branch into public_html.
- `hostinger`: compiled public files, including index.html, assets, brand files and .htaccess. Deploy this branch.
- GitHub Actions builds and tests pushes to main, then updates hostinger. No Hostinger secrets are needed in this workflow. Your Hostinger connection handles deployment after the branch changes.

## Connect in hPanel

1. Open Websites and select your web hosting plan. Choose Create website / Add website → Custom PHP/HTML website → empty website. Do not choose Web App or Node.js.
2. Assign the domain you already purchased. If it is assigned to an existing site, use that site's dashboard or a temporary domain while preparing the migration; do not overwrite an existing site without a backup.
3. Open the website Dashboard → Advanced → Git → Connect with GitHub.
4. Authorize the Hostinger GitHub app for PrajaktaAdlytica/LoadWindow. Select that repository.
5. Set Branch to `hostinger` and deployment/root directory to `public_html`. This is the destination directory, not a Vite build-output setting. No install, build or start command is required on Hostinger.
6. Back up any existing files first. Use an empty target for the initial deployment, moving any default.php/index placeholder out of public_html. Click Deploy.
7. Confirm index.html, .htaccess, assets/ and brand/ are directly inside public_html. Do not place them inside an extra dist, client or repository-name folder.
8. Use the website's domain connection panel to confirm DNS points to this hosting account. With Hostinger nameservers it may already be connected. With external DNS, apply the exact records hPanel gives you at that DNS provider; preserve email MX/TXT records. Allow up to 24 hours for propagation.
9. Confirm SSL is active in the site's Security / SSL settings, and enable HTTPS redirection using hPanel if offered.
10. Visit the domain, then open and refresh `/pricing`, `/products/compute-proof` and `/demo/cases/LW-DEMO-004`. Verify intro motion, navigation and image loading on desktop and mobile. The included .htaccess handles browser-route refreshes and returns 404 for missing assets/API paths.

## Future changes

Push source changes to main. In GitHub → Actions, wait for Build Hostinger website to succeed. The workflow updates hostinger, and a connected Hostinger GitHub auto-deployment should publish it. If your hPanel uses legacy Git integration, enable its Auto Deployment webhook or click Deploy manually. Check both GitHub Actions and Hostinger deployment logs if an update is missing.

## If Git integration is unavailable

Some plans, including Agency configurations, may not offer this Git connection. Download the `LoadWindow-Hostinger-public_html` artifact from a successful GitHub Actions run, or use the locally supplied `LoadWindow-Hostinger-public_html.zip`. Upload and extract its contents using Files → File Manager → public_html, including the hidden .htaccess file. Back up an existing site first. Future updates then require another upload unless a separate deployment connection is configured.

You can also download the hostinger branch as a ZIP from GitHub; move the contents of its wrapper directory into public_html after extraction.

## Scope and verification

The local build and 11 tests passed before push. Apache/LiteSpeed rules must also be verified on the actual Hostinger account after deployment. This work does not configure hPanel or DNS. Inquiries remain local drafts, authentication is unconnected, and the product demo remains synthetic with no actuation. Hosting the files does not add a PHP backend or email delivery.

## Official references checked 26 October 2026

- https://www.hostinger.com/support/1583214-how-to-add-a-website-in-hostinger/
- https://docs.hostinger.com/websites/git
- https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/
