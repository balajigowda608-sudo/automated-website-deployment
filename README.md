# Automated Website Deployment using GitHub Actions

A beginner-friendly DevOps mini project. It contains a responsive deployment dashboard and a GitHub Actions workflow that automatically publishes the website to GitHub Pages whenever code is pushed to the `main` branch.

## Project objective

To automate website deployment using CI/CD principles so that developers do not need to upload website files manually after every update.

## Technologies used

- HTML5 — website structure
- CSS3 — responsive dashboard design
- JavaScript — demo deployment interaction
- Git and GitHub — source-code version control
- GitHub Actions — workflow automation
- GitHub Pages — website hosting

## Project structure

```text
automated-website-deployment/
├── index.html
├── styles.css
├── script.js
├── README.md
└── .github/
    └── workflows/
        └── deploy.yml
```

## How the project works

1. Developer edits the website code.
2. Developer commits and pushes changes to the `main` branch.
3. GitHub detects the push event and starts the Actions workflow.
4. The runner checks out the repository.
5. GitHub Pages is configured and the website files are packaged as an artifact.
6. The artifact is deployed to GitHub Pages.
7. The updated website becomes available at the GitHub Pages URL.

## Setup and run locally

1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser. For the best local development experience, use the VS Code Live Server extension.
4. The dashboard's **Simulate deployment** button adds a sample deployment row. This is a frontend demonstration, not a real GitHub API connection.

## Deploy it using GitHub Actions

1. Create a new **public** GitHub repository, for example `automated-website-deployment`.
2. Upload all project files and folders to the repository. Make sure `.github/workflows/deploy.yml` is included.
3. Commit the files to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch** only if required to initialize Pages; the workflow deployment uses GitHub Actions. Ensure Pages is enabled for the repository.
6. Open **Settings → Actions → General → Workflow permissions** and allow the workflow to run. The workflow declares the required permissions in YAML.
7. Open the **Actions** tab and watch the **Deploy website to GitHub Pages** workflow.
8. After it succeeds, open **Settings → Pages** to find the published website URL.

For subsequent updates, edit files and push to `main`. GitHub Actions will automatically run the deployment again.

## Workflow explanation

- `on.push.branches: [main]`: starts the workflow when changes are pushed to `main`.
- `workflow_dispatch`: also allows a manual run from the Actions tab.
- `permissions`: grants read access to repository contents and the permissions needed to publish Pages.
- `actions/checkout`: checks out the repository files on the runner.
- `actions/configure-pages`: prepares GitHub Pages deployment.
- `actions/upload-pages-artifact`: packages the site files.
- `actions/deploy-pages`: publishes the artifact to GitHub Pages.

## How to demonstrate in a project review

1. Show the dashboard in a browser.
2. Show the repository structure and the workflow YAML file.
3. Make a small visible change in `index.html`, such as changing the dashboard subtitle.
4. Commit and push the change to `main`.
5. Open the GitHub **Actions** tab and show the workflow stages and green success result.
6. Open the GitHub Pages URL and show the updated website.

## Important note about dashboard data

The deployment cards and deployment history are sample values for presentation. They are not connected to the GitHub Actions API. The actual automation is performed by the workflow file, and real run status is visible in the repository's **Actions** tab.

## Expected outcome

A website that is automatically published to GitHub Pages after every push to the `main` branch, demonstrating source control, workflow automation, and continuous deployment.
