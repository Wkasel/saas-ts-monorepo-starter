# Windows Development Guide for National Ag Finance Monorepo

This guide is for developers working on this monorepo from a Windows machine. While direct development on Windows is possible, the nature of modern JavaScript tooling (often Linux-first) and our monorepo setup can sometimes lead to environment-specific issues.

**Our primary recommendation for Windows users is to use Windows Subsystem for Linux (WSL) 2 for the most seamless and consistent development experience.**

## Common Issues on Windows (Native Environment)

If you're not using WSL 2 and are trying to run the project directly on Windows (e.g., via PowerShell, CMD, or even Git Bash directly on the Windows filesystem), you might encounter:

1.  **Script Failures:** `package.json` scripts often use Unix-style commands (e.g., `rm -rf`, complex `&&` chains) that don't work reliably in native Windows shells. This can lead to Turborepo reporting "no tasks were executed" or other strange build/lint failures.
2.  **Pathing Issues:** Differences in path separators (`\` vs. `/`) can sometimes cause problems, although Node.js and many tools try to handle this.
3.  **Tooling Inconsistencies:** Some development tools might have subtle behavioral differences or bugs on Windows compared to Linux/macOS.

## Recommended Windows Development Setup

**Important Note:** Regardless of the option chosen below, ensure all `pnpm ...` commands are run from within the recommended shell environment (WSL 2 terminal or Git Bash terminal). This is especially important for scripts that call `.sh` files (like the Docker helper scripts).

### Option 1: WSL 2 (Highly Recommended)

WSL 2 provides a full Linux kernel directly on Windows, offering the best compatibility and performance for most web development tasks.

**A. Prerequisites:**

1.  **Windows Version:** Ensure your Windows 10 version is 1903 or higher (Build 18362+) for x64 systems, or Version 2004 or higher (Build 19041+) for ARM64 systems. For Windows 11, any version is fine.
2.  **Virtualization Enabled:** CPU virtualization must be enabled in your computer's BIOS/UEFI. This is usually found under CPU configuration settings and might be labeled as "Intel VT-x", "AMD-V", or similar. Most modern PCs have this enabled by default, but if `wsl --install` fails, this is a common culprit.

**B. Installation Steps:**

1.  **Open PowerShell as Administrator:** Search for "PowerShell", right-click, and select "Run as administrator".

2.  **Enable WSL and Virtual Machine Platform Features (if not already enabled by the simple install):**
    Older Windows versions might require these steps. For newer Windows 10/11, `wsl --install` often handles this.
    ```powershell
    dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
    dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
    ```
    A restart will be required after running these.

3.  **Install WSL and a Linux Distribution (Recommended Simple Method):**
    In an administrator PowerShell or Command Prompt, run:
    ```powershell
    wsl --install
    ```
    This command will:
    *   Enable necessary optional features (like Virtual Machine Platform).
    *   Download and install the latest Linux kernel.
    *   Set WSL 2 as your default version.
    *   Download and install a Linux distribution (Ubuntu is the default if no other is specified).
    You will need to restart your machine after this step completes.

4.  **Install a Specific Linux Distribution (Optional):**
    If Ubuntu wasn't installed by default or you prefer another distribution (like Debian, Fedora, etc.):
    *   List available distributions: `wsl --list --online` or `wsl -l -o`
    *   Install your chosen distribution: `wsl --install -d <DistributionName>` (e.g., `wsl --install -d Ubuntu-22.04`)
    *   You can also find distributions in the Microsoft Store.

5.  **Set WSL 2 as Default (if needed):**
    If you previously had WSL 1, ensure WSL 2 is the default for new installations:
    ```powershell
    wsl --set-default-version 2
    ```
    You can also convert existing WSL 1 distributions to WSL 2: `wsl --set-version <distributionName> 2`

6.  **Initial Linux Setup:**
    *   The first time you launch your new Linux distribution (e.g., by typing `ubuntu` in the Start Menu or `wsl` in PowerShell), it will complete its installation and prompt you to create a Unix username and password. These do *not* have to be the same as your Windows credentials.

**C. Setting up Your Development Environment in WSL 2:**

1.  **Open Your WSL Terminal:** Launch your installed Linux distribution (e.g., Ubuntu).

2.  **Update Package Lists:**
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```

3.  **Install Essential Build Tools (Optional but Recommended):**
    ```bash
    sudo apt install -y build-essential git curl
    ```

4.  **Clone the Repository into the WSL Filesystem:**
    *   **IMPORTANT:** For best performance, always work with files stored *inside* the WSL 2 filesystem (e.g., in `/home/yourusername/dev/`), not on your Windows drives (e.g., `/mnt/c/Users/...`). Accessing Windows drives from WSL 2 is much slower for file-heavy operations.
    *   Navigate to your preferred development directory within WSL:
        ```bash
        mkdir -p ~/dev  # Creates a 'dev' folder in your Linux home directory if it doesn't exist
        cd ~/dev
        ```
    *   Clone the repository:
        ```bash
        git clone <your-repository-url>
        cd <your-repository-name>
        ```

5.  **Install pnpm within WSL:**
    ```bash
    curl -fsSL https://get.pnpm.io/install.sh | sh -
    ```
    *   Follow the on-screen instructions to add pnpm to your PATH. This usually involves adding a line like `export PATH="/home/yourusername/.local/share/pnpm:$PATH"` to your shell configuration file (`~/.bashrc` if using Bash, `~/.zshrc` if using Zsh).
    *   After editing the file, apply the changes: `source ~/.bashrc` or `source ~/.zshrc`.
    *   Verify installation: `pnpm --version`

6.  **Install Project Dependencies:**
    Navigate to your cloned project directory within WSL and run:
    ```bash
    pnpm install
    ```

7.  **Run Development Scripts:**
    All `pnpm run ...` commands (e.g., `pnpm run dev`, `pnpm run build`, `pnpm run lint`, `pnpm run docker:dev:up`) should now work as expected from your WSL terminal.

**D. IDE Integration (VS Code Recommended):**

Visual Studio Code has excellent integration with WSL 2.

1.  **Install the "WSL" Extension** in VS Code (published by Microsoft).
2.  **Open Project from WSL:**
    *   From your WSL terminal, navigate to your project directory and type:
        ```bash
        code .
        ```
    *   This will open VS Code on Windows, but it will be connected to the WSL environment, running its server components within Linux. You'll see "WSL: Ubuntu" (or your distro name) in the bottom-left corner of VS Code.
    *   All terminal operations within VS Code (Ctrl+`) will now use your WSL shell and filesystem by default.

**E. Tips for Working with WSL 2:**

*   **File Explorer Access:** You can access your WSL files from Windows File Explorer by typing `\\wsl$` or `\\wsl.localhost\<your-distro-name>` (e.g., `\\wsl.localhost\Ubuntu-22.04`) in the address bar.
*   **Resource Usage:** WSL 2 can consume a significant amount of RAM. You can configure its memory limits via a `.wslconfig` file in your Windows user profile directory (`C:\Users\<YourUserName>\.wslconfig`). Example:
    ```
    [wsl2]
    memory=8GB # Limits WSL 2 to 8GB of RAM
    processors=4 # Limits to 4 processors
    ```
    Restart WSL for changes to take effect (`wsl --shutdown` in PowerShell, then restart your distro).
*   **Docker Desktop Integration:** If you use Docker, ensure Docker Desktop is configured to use the WSL 2 backend for better performance and integration.

### Option 2: Git Bash (Less Ideal but Workable)

If you cannot use WSL 2, using Git Bash for all your terminal commands is the next best option. Git Bash provides a more Unix-like environment on Windows.

1.  **Install Git for Windows:** Ensure you have the latest version from [git-scm.com](https://git-scm.com/download/win).
2.  **Use Git Bash Exclusively:** Open Git Bash and navigate to your project directory (cloned onto your Windows filesystem).
3.  **Install pnpm:** Follow official pnpm instructions for Windows (usually via `npm install -g pnpm` if you have Node/npm installed, or by using the standalone installer).
4.  **Run Commands:** Execute all `pnpm ...` commands (including `pnpm run docker:dev:up` etc.) within the Git Bash terminal.

*Note: You might still encounter some script issues if they are very complex, but basic commands and those using `npx` or cross-platform tools like `rimraf` (which our `clean` scripts now use) should generally work.*_ 

## Option 3: Docker-Based Development Environment (Workaround for Persistent Issues)

If you continue to face issues with your native Windows setup (even with WSL or Git Bash, though this is less likely with WSL), or if you prefer a containerized environment, we provide a Docker setup that creates a consistent Linux development environment.

**Prerequisites:**
*   [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/) installed and running. (Ensure it's configured to use the WSL 2 backend if available for better performance).

**Setup & Usage:**

1.  **Clone the Repository:** If you haven't already, clone the repository to your machine.
2.  **Navigate to Project Root:** Open your preferred terminal (WSL, Git Bash, PowerShell, or CMD) in the project's root directory.
3.  **Build the Development Image (one-time, or when Dockerfile.dev/dependencies change):**
    ```bash
    docker-compose build
    ```
4.  **Start Development Services:**
    *   To start all applications and Storybook:
        ```bash
        docker-compose up -d
        ```
    *   To start specific applications (e.g., `platform` app and `storybook`):
        ```bash
        docker-compose up -d platform storybook
        ```
5.  **Access Applications in Your Browser:**
    *   Platform: `http://localhost:4000`
    *   Docs: `http://localhost:4001`
    *   Marketing Site: `http://localhost:4002`
    *   Admin: `http://localhost:4003`
    *   Storybook: `http://localhost:6006`

6.  **Hot Reloading:** When you save changes to your local code files, the applications running inside the Docker containers will automatically reload.

7.  **Viewing Logs:**
    *   Follow logs for all services:
        ```bash
        docker-compose logs -f
        ```
    *   Follow logs for a specific service (e.g., `platform`):
        ```bash
        docker-compose logs -f platform
        ```

8.  **Stopping Services:**
    ```bash
    docker-compose down
    ```
    (Add `-v` if you want to remove persistent volumes like the pnpm cache: `docker-compose down -v`)

9.  **Running Other Commands (Build, Lint, Test inside Docker):**
    If you need to run a one-off command like `build`, `lint`, or `test` for the whole monorepo *inside the Docker environment* (using the image's tools and dependencies):
    *   First, ensure the services are *not* running (`docker-compose down` if they are).
    *   Use `docker-compose run --rm base_dev_service <your_command>`.
        *   Example for `build`:
            ```bash
            docker-compose run --rm base_dev_service pnpm run build
            ```
        *   Example for `lint`:
            ```bash
            docker-compose run --rm base_dev_service pnpm run lint
            ```
        *   Example for `test`:
            ```bash
            docker-compose run --rm base_dev_service pnpm run test
            ```
    *   The `base_dev_service` is defined in `docker-compose.yml` and uses the correct image and volume mounts. `--rm` cleans up the container after the command finishes.

## Troubleshooting Docker Setup

*   **"File not found" errors (e.g., for `pnpm-lock.yaml` or `package.json`) during `docker-compose build` or `docker build`:**
    *   This usually means Docker cannot access your project files. Ensure your project directory (or a parent like your main `Dev` or `Users` folder) is added to Docker Desktop's list of shared directories:
        *   **macOS:** Docker Desktop > Settings (Preferences) > Resources > File Sharing.
        *   **Windows (with WSL 2 backend):** File sharing is generally handled well, but ensure your project is within the WSL 2 filesystem if Docker Desktop is using the WSL 2 engine. If using Hyper-V backend (less common now), check File Sharing settings similarly.
        *   **Windows (without WSL 2 for Docker):** Docker Desktop > Settings > Resources > File Sharing.
    *   After adding/verifying the path, apply changes and restart Docker Desktop.
*   **Performance:** If Docker feels slow, ensure Docker Desktop is using the WSL 2 backend (on Windows) and has sufficient resources (CPU/RAM) allocated in its settings.
*   **Port Conflicts:** If an application fails to start due to a port already being in use, check if you have another process on your host machine using that port, or change the host-side port mapping in `docker-compose.yml` (e.g., `"4005:4000"` to map container port 4000 to host port 4005).

By following these guidelines, especially the WSL 2 recommendation, Windows developers should have a smoother experience contributing to this project. 