import React, { useEffect, useMemo, useState } from 'react';
import './GitHubLearning.css';

const roadmap = [
  {
    id: 1,
    title: 'Introduction to Git',
    icon: '🌱',
    level: 'Beginner',
    description: 'Understand version control and why developers use Git.',
    topics: [
      {
        title: 'What is version control?',
        description:
          'Version control tracks changes made to files over time. It helps you see what changed, when it changed, and who changed it.',
        example:
          'Imagine writing a project report. You save versions such as report-v1, report-v2 and report-final. Git manages these versions in an organised way.',
        task: 'Write down three reasons why keeping versions of your project is useful.',
      },
      {
        title: 'What is Git?',
        description:
          'Git is a distributed version control system. It records snapshots of your project so you can review changes and return to earlier versions.',
        example: 'git commit -m "My first save"',
        task: 'Explain in your own words what Git does.',
      },
      {
        title: 'Git vs GitHub',
        description:
          'Git is the version-control tool installed on your computer. GitHub is an online platform where you can host Git repositories and collaborate with others.',
        example:
          'Git = the tool that tracks your project. GitHub = an online place to store and share that project.',
        task: 'Write one difference between Git and GitHub.',
      },
      {
        title: 'Repositories and commits',
        description:
          'A repository is a project tracked by Git. A commit is a saved snapshot of the changes in that repository.',
        example: 'git init\ngit add .\ngit commit -m "First commit"',
        task: 'Identify the difference between a repository and a commit.',
      },
    ],
  },
  {
    id: 2,
    title: 'Git Installation & Setup',
    icon: '⚙️',
    level: 'Beginner',
    description: 'Install Git and configure your identity and preferences.',
    topics: [
      {
        title: 'Install Git on Windows',
        description:
          'Download Git for Windows from the official Git website and follow the installer. Git Bash is included and provides a terminal for Git commands.',
        example: 'Official download: https://git-scm.com/downloads',
        task: 'Install Git if it is not already installed.',
      },
      {
        title: 'Check Git installation',
        description:
          'Open Git Bash or a terminal and check whether Git is available.',
        example: 'git --version',
        task: 'Run the command and note the version displayed.',
      },
      {
        title: 'Configure your username',
        description:
          'Git records an author name and email address in commits. Configure these values before making commits.',
        example: 'git config --global user.name "Your Name"',
        task: 'Set your Git username.',
      },
      {
        title: 'Configure your email and editor',
        description:
          'Set the email address you use for your Git commits. You can also choose a default text editor.',
        example:
          'git config --global user.email "you@example.com"\ngit config --global core.editor "code --wait"',
        task: 'Set your email and inspect your configuration with git config --list.',
      },
    ],
  },
  {
    id: 3,
    title: 'Git Basics',
    icon: '📁',
    level: 'Beginner',
    description: 'Learn how to create repositories and save project changes.',
    topics: [
      {
        title: 'Create a project folder',
        description:
          'Create a folder for your project and open a terminal inside it. Git tracks files inside the repository folder.',
        example: 'mkdir my-project\ncd my-project',
        task: 'Create a folder named git-practice.',
      },
      {
        title: 'Initialize a repository',
        description:
          'The git init command creates a new Git repository in the current folder.',
        example: 'git init',
        task: 'Initialize Git inside your practice folder.',
      },
      {
        title: 'Understand the working area',
        description:
          'Git has a working directory, a staging area, and a repository. You edit files in the working directory, stage selected changes, then commit them.',
        example:
          'Working directory → git add → Staging area → git commit → Repository',
        task: 'Explain the three areas in your own words.',
      },
      {
        title: 'Make your first commit',
        description:
          'A commit saves the staged changes as a snapshot in the repository history.',
        example: 'git status\ngit add .\ngit commit -m "My first commit"',
        task: 'Create a text file, stage it, and make your first commit.',
      },
    ],
  },
  {
    id: 4,
    title: 'Essential Git Commands',
    icon: '⌨️',
    level: 'Beginner',
    description: 'Practise the everyday commands used in Git projects.',
    topics: [
      {
        title: 'Check repository status',
        description:
          'git status shows which files are modified, staged, untracked, or ready to commit.',
        example: 'git status',
        task: 'Change a file and run git status.',
      },
      {
        title: 'Add files to staging',
        description:
          'git add stages changes for the next commit. You can stage one file or all changes.',
        example: 'git add index.html\ngit add .',
        task: 'Stage one file, then stage all remaining changes.',
      },
      {
        title: 'Commit changes',
        description:
          'git commit records staged changes. Use a short message that explains what you changed.',
        example: 'git commit -m "Add homepage"',
        task: 'Make a commit with a clear message.',
      },
      {
        title: 'View commit history',
        description:
          'git log displays commit history. The one-line option gives a compact view.',
        example: 'git log\ngit log --oneline',
        task: 'View the history of your practice repository.',
      },
      {
        title: 'See file differences',
        description:
          'git diff shows unstaged changes. git diff --staged shows changes that have been staged.',
        example: 'git diff\ngit diff --staged',
        task: 'Edit a file and compare the output before and after staging.',
      },
    ],
  },
  {
    id: 5,
    title: 'Branching & Merging',
    icon: '🌿',
    level: 'Intermediate',
    description: 'Work on separate versions of a project safely.',
    topics: [
      {
        title: 'What is a branch?',
        description:
          'A branch is an independent line of development. It lets you work on a feature without changing the main branch immediately.',
        example: 'git branch feature-login',
        task: 'Explain why developers create branches.',
      },
      {
        title: 'Create and switch branches',
        description:
          'Create a branch with git branch, or create and switch to it using git switch -c.',
        example: 'git branch\ngit switch -c feature-login',
        task: 'Create a branch named practice-feature and switch to it.',
      },
      {
        title: 'Merge branches',
        description:
          'Merging brings changes from another branch into the branch you currently have checked out.',
        example: 'git switch main\ngit merge practice-feature',
        task: 'Merge your practice branch into main.',
      },
      {
        title: 'Resolve merge conflicts',
        description:
          'A merge conflict happens when Git cannot automatically combine changes. Open the conflicted files, choose the correct content, remove conflict markers, then stage and commit the resolution.',
        example:
          'git status\ngit add .\ngit commit -m "Resolve merge conflict"',
        task: 'Practise resolving a conflict in a test repository.',
      },
    ],
  },
  {
    id: 6,
    title: 'Undoing Changes',
    icon: '↩️',
    level: 'Intermediate',
    description: 'Learn safe ways to undo edits, staging, and commits.',
    topics: [
      {
        title: 'Discard unstaged changes',
        description:
          'git restore can discard changes in a tracked file that have not been staged. This permanently removes those local edits.',
        example: 'git restore filename.txt',
        task: 'Practise only in a test file that you can safely change.',
      },
      {
        title: 'Unstage files',
        description:
          'If you staged a file by mistake, git restore --staged removes it from the staging area without deleting your working changes.',
        example: 'git restore --staged filename.txt',
        task: 'Stage a file and then unstage it.',
      },
      {
        title: 'Undo commits with revert',
        description:
          'git revert creates a new commit that reverses the changes introduced by an earlier commit. It is often suitable for shared history.',
        example: 'git revert COMMIT_ID',
        task: 'Learn how revert differs from deleting history.',
      },
      {
        title: 'Reset and restore',
        description:
          'git reset moves the current branch pointer and can change the staging area or working directory depending on the option. Use it carefully, especially on shared work.',
        example: 'git reset --soft HEAD~1\ngit reset --mixed HEAD~1',
        task: 'Explain the difference between --soft and --mixed. Practise only in a disposable repository.',
      },
    ],
  },
  {
    id: 7,
    title: 'GitHub Introduction',
    icon: '🐙',
    level: 'Beginner',
    description: 'Understand GitHub accounts, repositories, and project pages.',
    topics: [
      {
        title: 'What is GitHub?',
        description:
          'GitHub is an online platform for hosting Git repositories. It also provides tools for collaboration, code review, project management, and automation.',
        example: 'Website: https://github.com',
        task: 'Visit GitHub and explore its home page.',
      },
      {
        title: 'Create a GitHub account',
        description:
          'Create an account using your email address and choose a username. Keep your password secure and enable two-factor authentication.',
        example: 'https://github.com/signup',
        task: 'Create or sign in to your GitHub account.',
      },
      {
        title: 'Explore a repository',
        description:
          'A GitHub repository page can show files, commit history, branches, issues, pull requests, and project documentation.',
        example:
          'Open a public repository and inspect its Code, Issues, and Pull requests tabs.',
        task: 'Explore one public repository and identify its main sections.',
      },
      {
        title: 'Public and private repositories',
        description:
          'A public repository can be viewed by anyone. A private repository is limited to people who have been granted access.',
        example:
          'Choose Public for open projects or Private for work you want to restrict.',
        task: 'Explain when you might choose each visibility setting.',
      },
    ],
  },
  {
    id: 8,
    title: 'Connect Git with GitHub',
    icon: '🔗',
    level: 'Beginner',
    description: 'Connect a local repository to a remote GitHub repository.',
    topics: [
      {
        title: 'Create a remote repository',
        description:
          'Create a new repository on GitHub. If you already have a local project, you can start with an empty remote repository.',
        example:
          'On GitHub, choose New repository and enter a repository name.',
        task: 'Create a practice repository on GitHub.',
      },
      {
        title: 'Understand remote URLs',
        description:
          'A remote is a named reference to another repository. The common remote name is origin.',
        example:
          'git remote add origin https://github.com/USERNAME/REPOSITORY.git',
        task: 'Find the HTTPS URL of your GitHub practice repository.',
      },
      {
        title: 'Push your first project',
        description:
          'Push sends local commits to a remote repository. Set the upstream branch when pushing a branch for the first time.',
        example: 'git branch -M main\ngit push -u origin main',
        task: 'Push your practice project to GitHub.',
      },
      {
        title: 'Clone a repository',
        description:
          'Cloning creates a local copy of a remote repository, including its Git history.',
        example: 'git clone https://github.com/USERNAME/REPOSITORY.git',
        task: 'Clone a repository into a different folder.',
      },
    ],
  },
  {
    id: 9,
    title: 'Working with GitHub',
    icon: '☁️',
    level: 'Intermediate',
    description: 'Keep local and remote repositories up to date.',
    topics: [
      {
        title: 'Push and pull',
        description:
          'git push sends your commits to a remote. git pull fetches remote changes and integrates them into your current branch.',
        example: 'git push origin main\ngit pull origin main',
        task: 'Practise pushing a local change and pulling an update.',
      },
      {
        title: 'Fetch and remote status',
        description:
          'git fetch downloads remote updates without integrating them into your current branch. It lets you inspect changes before merging.',
        example: 'git fetch origin\ngit status',
        task: 'Run git fetch and inspect the status.',
      },
      {
        title: 'README files',
        description:
          'A README explains what a project does, how to install or run it, and how others can use or contribute to it.',
        example: '# My Project\n\nA short description of the project.',
        task: 'Create a README.md file for your project.',
      },
      {
        title: 'GitHub releases and tags',
        description:
          'Tags mark important points in Git history, often version numbers. GitHub releases package notes and downloads around a tag.',
        example: 'git tag v1.0.0\ngit push origin v1.0.0',
        task: 'Learn why projects use version tags.',
      },
    ],
  },
  {
    id: 10,
    title: 'Collaboration',
    icon: '🤝',
    level: 'Intermediate',
    description: 'Work with other developers using GitHub collaboration tools.',
    topics: [
      {
        title: 'Fork a repository',
        description:
          "A fork is your own GitHub copy of another user's repository. It lets you experiment or prepare contributions without direct write access.",
        example: 'Open a repository on GitHub and select Fork.',
        task: 'Find a public repository and locate its Fork option.',
      },
      {
        title: 'Pull requests',
        description:
          'A pull request proposes changes from one branch or repository into another. It allows discussion and review before merging.',
        example:
          'Create a feature branch, push it, then open a pull request on GitHub.',
        task: 'Explore the pull request page and its review options.',
      },
      {
        title: 'Issues and discussions',
        description:
          'Issues track bugs, tasks, and ideas. Discussions provide a space for questions and broader conversations when enabled.',
        example:
          'Create an issue titled "Improve the project README" in a practice repository.',
        task: 'Create a practice issue.',
      },
      {
        title: 'Code reviews',
        description:
          'Code reviews help teammates check changes, suggest improvements, and catch problems before merging.',
        example: 'Review a pull request and leave a constructive comment.',
        task: 'Write three things you would check during a code review.',
      },
    ],
  },
  {
    id: 11,
    title: 'Advanced Git',
    icon: '🧠',
    level: 'Advanced',
    description: 'Learn more powerful Git tools and workflows.',
    topics: [
      {
        title: 'Rebase',
        description:
          'Rebase reapplies commits on top of another base commit. It can create a cleaner, linear history, but rewriting shared history requires care.',
        example: 'git switch feature\ngit rebase main',
        task: 'Explain one difference between merge and rebase.',
      },
      {
        title: 'Cherry-pick',
        description:
          'Cherry-pick applies the changes introduced by a specific commit onto your current branch.',
        example: 'git cherry-pick COMMIT_ID',
        task: 'Learn when copying one specific commit is useful.',
      },
      {
        title: 'Stash changes',
        description:
          'Stash temporarily stores uncommitted changes so you can switch tasks and return to them later.',
        example: 'git stash\ngit stash list\ngit stash pop',
        task: 'Stash a change, switch branches, then restore it.',
      },
      {
        title: 'Git tags and reflog',
        description:
          'Tags give names to important commits. The reflog records recent movements of HEAD and branch references, which can help locate commits after mistakes.',
        example: 'git tag\ngit reflog',
        task: 'Inspect tags and reflog in a practice repository.',
      },
      {
        title: 'Submodules and worktrees',
        description:
          'Submodules let one repository include another repository. Worktrees let you check out multiple branches of the same repository in separate directories.',
        example: 'git worktree add ../feature-folder feature',
        task: 'Read about when submodules or worktrees are useful.',
      },
    ],
  },
  {
    id: 12,
    title: 'GitHub Advanced Features',
    icon: '🚀',
    level: 'Advanced',
    description:
      'Explore project management, automation, and repository settings.',
    topics: [
      {
        title: 'GitHub Projects',
        description:
          'Projects help organise work using tables, boards, and views. They can track issues, pull requests, and tasks.',
        example:
          'Create a project board with Todo, In Progress, and Done columns.',
        task: 'Design a simple board for your app.',
      },
      {
        title: 'GitHub Actions',
        description:
          'GitHub Actions automates workflows such as running tests, building applications, and deploying code when events happen.',
        example: 'Workflow files are usually stored in .github/workflows/.',
        task: 'Explore a basic workflow file and identify its trigger.',
      },
      {
        title: 'GitHub Pages',
        description:
          'GitHub Pages can publish static websites from a repository, depending on repository and account settings.',
        example: 'A static portfolio can be hosted using GitHub Pages.',
        task: 'Explore the Pages section in repository settings.',
      },
      {
        title: 'Repository settings and permissions',
        description:
          'Repository settings control access, branches, features, webhooks, and other project options. Give collaborators only the access they need.',
        example:
          'Open Settings and review Collaborators and branch protection options.',
        task: 'Identify where repository access is managed.',
      },
    ],
  },
  {
    id: 13,
    title: 'Git & GitHub Security',
    icon: '🔐',
    level: 'Advanced',
    description: 'Protect accounts, repositories, and project secrets.',
    topics: [
      {
        title: 'SSH keys',
        description:
          'SSH keys can authenticate your computer with GitHub without entering your account password for every Git operation.',
        example: 'ssh-keygen -t ed25519 -C "you@example.com"',
        task: 'Read the official GitHub guide to SSH key setup.',
      },
      {
        title: 'Personal access tokens',
        description:
          'Personal access tokens can authenticate supported GitHub operations. Treat them like passwords and grant only necessary permissions.',
        example:
          'Create a token in GitHub settings and store it securely; never paste it into source code.',
        task: 'Learn the difference between classic and fine-grained tokens.',
      },
      {
        title: 'Protect secrets',
        description:
          'Never commit passwords, API keys, private tokens, or other secrets. Use environment variables and secure secret storage.',
        example:
          'Add .env to .gitignore so local environment files are not tracked.',
        task: 'Create a .gitignore file for a practice project.',
      },
      {
        title: 'Branch protection and security alerts',
        description:
          'Branch protection rules can require reviews or status checks. GitHub security features can help identify vulnerable dependencies and exposed secrets.',
        example:
          'Review branch protection and the Security tab of a repository.',
        task: 'List two settings that can improve repository security.',
      },
    ],
  },
  {
    id: 14,
    title: 'Real-World Projects',
    icon: '🏗️',
    level: 'Practice',
    description: 'Use Git and GitHub in projects that demonstrate your skills.',
    topics: [
      {
        title: 'Project 1: Personal portfolio',
        description:
          'Create a simple portfolio website and track every meaningful change with Git commits.',
        example:
          'Create index.html, style.css, and README.md. Push the project to GitHub.',
        task: 'Build and publish a basic portfolio repository.',
      },
      {
        title: 'Project 2: Task manager',
        description:
          'Create a small task manager. Use separate branches for features and merge them when complete.',
        example:
          'Branches: feature/add-task, feature/delete-task, feature/design.',
        task: 'Build a task manager and practise feature branches.',
      },
      {
        title: 'Project 3: Team collaboration',
        description:
          'Practise a team workflow using issues, branches, pull requests, reviews, and merges.',
        example:
          'Create an issue, make a branch, commit a fix, and open a pull request.',
        task: 'Complete a sample contribution workflow.',
      },
      {
        title: 'Project 4: Automated workflow',
        description:
          'Add a GitHub Actions workflow that runs a basic check whenever code is pushed or a pull request is opened.',
        example: 'Create a YAML workflow inside .github/workflows/.',
        task: 'Build a simple automated check for a project.',
      },
    ],
  },
  {
    id: 15,
    title: 'Complete Command Reference',
    icon: '📚',
    level: 'Reference',
    description: 'Revise important Git commands by category.',
    topics: [
      {
        title: 'Setup and configuration commands',
        description:
          'Use these commands to configure Git and inspect your settings.',
        commands: [
          ['git --version', 'Display the installed Git version.'],
          ['git config --list', 'Show Git configuration values.'],
          [
            'git config --global user.name "Your Name"',
            'Set your global author name.',
          ],
          [
            'git config --global user.email "you@example.com"',
            'Set your global author email.',
          ],
          [
            'git config --global core.editor "code --wait"',
            'Set Visual Studio Code as the editor.',
          ],
          ['git help', 'Open Git help.'],
          ['git help commit', 'Open help for a specific command.'],
        ],
      },
      {
        title: 'Repository and status commands',
        description:
          'Use these commands to create repositories and inspect their state.',
        commands: [
          ['git init', 'Create a new repository.'],
          ['git clone URL', 'Copy a remote repository locally.'],
          ['git status', 'Show working-tree and staging status.'],
          ['git log', 'Show commit history.'],
          [
            'git log --oneline --graph --all',
            'Show a compact graph of branches and commits.',
          ],
          ['git show COMMIT_ID', 'Show details about a commit.'],
          ['git diff', 'Show unstaged changes.'],
          ['git diff --staged', 'Show staged changes.'],
        ],
      },
      {
        title: 'Staging and commit commands',
        description: 'Use these commands to prepare and save changes.',
        commands: [
          ['git add filename', 'Stage one file.'],
          ['git add .', 'Stage changes under the current directory.'],
          ['git add -A', 'Stage all changes, including deletions.'],
          ['git commit -m "message"', 'Create a commit with a message.'],
          [
            'git commit --amend',
            'Edit the latest commit; use carefully if it was shared.',
          ],
          ['git rm filename', 'Remove a tracked file and stage the removal.'],
          ['git mv old new', 'Move or rename a tracked file.'],
        ],
      },
      {
        title: 'Branch and merge commands',
        description: 'Use these commands to work with branches.',
        commands: [
          ['git branch', 'List local branches.'],
          ['git branch branch-name', 'Create a branch.'],
          ['git switch branch-name', 'Switch branches.'],
          ['git switch -c branch-name', 'Create and switch to a branch.'],
          ['git merge branch-name', 'Merge a branch into the current branch.'],
          ['git branch -d branch-name', 'Delete a merged local branch.'],
          ['git branch -m new-name', 'Rename the current branch.'],
        ],
      },
      {
        title: 'Remote and GitHub commands',
        description:
          'Use these commands to connect and synchronise with remote repositories.',
        commands: [
          ['git remote -v', 'List remote names and URLs.'],
          ['git remote add origin URL', 'Add a remote named origin.'],
          ['git remote remove origin', 'Remove a remote.'],
          [
            'git fetch origin',
            'Download remote updates without integrating them.',
          ],
          ['git pull', 'Fetch and integrate remote changes.'],
          ['git push', 'Send local commits to the remote.'],
          ['git push -u origin main', 'Push main and set its upstream.'],
          ['git push --tags', 'Push local tags.'],
        ],
      },
      {
        title: 'Undo and recovery commands',
        description:
          'These commands can change or recover local history. Understand them before using them on important work.',
        commands: [
          ['git restore filename', 'Discard unstaged changes in a file.'],
          [
            'git restore --staged filename',
            'Unstage a file but keep its changes.',
          ],
          [
            'git revert COMMIT_ID',
            'Create a new commit that reverses another commit.',
          ],
          [
            'git reset --soft HEAD~1',
            'Move HEAD back while keeping changes staged.',
          ],
          ['git reset --mixed HEAD~1', 'Move HEAD back and unstage changes.'],
          ['git stash', 'Temporarily store working changes.'],
          ['git stash list', 'List saved stashes.'],
          ['git stash pop', 'Reapply and remove the latest stash.'],
          ['git reflog', 'Show recent movements of HEAD and references.'],
        ],
      },
      {
        title: 'Advanced commands',
        description: 'Useful commands for more advanced workflows.',
        commands: [
          ['git rebase main', 'Reapply current branch commits on top of main.'],
          [
            'git cherry-pick COMMIT_ID',
            'Apply one commit to the current branch.',
          ],
          ['git tag v1.0.0', 'Create a tag.'],
          ['git tag -a v1.0.0 -m "Version 1.0.0"', 'Create an annotated tag.'],
          ['git worktree list', 'List linked working trees.'],
          ['git worktree add PATH BRANCH', 'Create another working tree.'],
          [
            'git submodule add URL PATH',
            'Add another repository as a submodule.',
          ],
          ['git clean -n', 'Preview untracked files that would be removed.'],
        ],
      },
    ],
  },
];

const STORAGE_KEY = 'lifeTrackerGitHubProgress';
const NOTES_KEY = 'lifeTrackerGitHubNotes';
const SESSION_KEY = 'lifeTrackerGitHubPracticeSessions';
const COMPLETION_DATES_KEY = 'lifeTrackerGitHubCompletionDates';

const todayString = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
};

const currentMonthString = () => todayString().slice(0, 7);

export default function GitHubLearning() {
  const [page, setPage] = useState('home');
  const [selectedStep, setSelectedStep] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);

  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(NOTES_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [sessions, setSessions] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SESSION_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [completionDates, setCompletionDates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(COMPLETION_DATES_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [commandSearch, setCommandSearch] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(currentMonthString());
  const [practiceDate, setPracticeDate] = useState(todayString());
  const [practiceMinutes, setPracticeMinutes] = useState('30');
  const [practiceNote, setPracticeNote] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem(COMPLETION_DATES_KEY, JSON.stringify(completionDates));
  }, [completionDates]);

  const allTopics = useMemo(
    () =>
      roadmap.flatMap((step) =>
        step.topics.map((topic) => `${step.id}-${topic.title}`)
      ),
    []
  );

  const totalTopics = allTopics.length;
  const completedCount = allTopics.filter((id) => completed[id]).length;
  const overallProgress = totalTopics
    ? Math.round((completedCount / totalTopics) * 100)
    : 0;

  const stepProgress = (step) => {
    const done = step.topics.filter(
      (topic) => completed[`${step.id}-${topic.title}`]
    ).length;

    return {
      done,
      total: step.topics.length,
      percent: Math.round((done / step.topics.length) * 100),
    };
  };

  const toggleComplete = (step, topic) => {
    const key = `${step.id}-${topic.title}`;
    const willComplete = !completed[key];

    setCompleted((previous) => ({
      ...previous,
      [key]: willComplete,
    }));

    setCompletionDates((previous) => {
      const updated = { ...previous };

      if (willComplete) {
        updated[key] = todayString();
      } else {
        delete updated[key];
      }

      return updated;
    });
  };

  const openStep = (step) => {
    setSelectedStep(step);
    setPage('step');
    setCommandSearch('');
  };

  const openTopic = (topic) => {
    setSelectedTopic(topic);
    setPage('lesson');
    setCommandSearch('');
  };

  const goBack = () => {
    if (page === 'lesson') {
      setPage('step');
    } else {
      setPage('home');
      setSelectedStep(null);
      setSelectedTopic(null);
    }
  };

  const lessonKey =
    selectedStep && selectedTopic
      ? `${selectedStep.id}-${selectedTopic.title}`
      : '';

  const filteredCommands =
    selectedTopic?.commands?.filter(([command, description]) =>
      `${command} ${description}`
        .toLowerCase()
        .includes(commandSearch.toLowerCase())
    ) || [];

  const monthSessions = sessions
    .filter((session) => session.date?.startsWith(selectedMonth))
    .sort((a, b) => b.date.localeCompare(a.date));

  const monthMinutes = monthSessions.reduce(
    (total, session) => total + Number(session.minutes || 0),
    0
  );

  const monthHours = Math.floor(monthMinutes / 60);
  const remainingMinutes = monthMinutes % 60;

  const monthCompletedTopics = allTopics.filter(
    (key) => completed[key] && completionDates[key]?.startsWith(selectedMonth)
  ).length;

  const monthPracticeDays = new Set(
    monthSessions.map((session) => session.date)
  ).size;

  const monthProgress = totalTopics
    ? Math.round((monthCompletedTopics / totalTopics) * 100)
    : 0;

  const addPracticeSession = (event) => {
    event.preventDefault();

    const minutes = Number(practiceMinutes);

    if (!practiceDate || !Number.isFinite(minutes) || minutes <= 0) {
      alert('Please enter a valid date and practice time.');
      return;
    }

    const newSession = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: practiceDate,
      minutes,
      note: practiceNote.trim(),
    };

    setSessions((previous) => [...previous, newSession]);
    setSelectedMonth(practiceDate.slice(0, 7));
    setPracticeMinutes('30');
    setPracticeNote('');
  };

  const deleteSession = (id) => {
    setSessions((previous) => previous.filter((session) => session.id !== id));
  };

  const formatMonth = (month) => {
    if (!month) return '';
    return new Date(`${month}-01T00:00:00`).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="gh-learning">
      {page === 'home' && (
        <>
          <div className="gh-hero">
            <div>
              <span className="gh-eyebrow">YOUR LEARNING ROADMAP</span>
              <h1>Git & GitHub Learning</h1>
              <p>
                Learn Git and GitHub step by step, from beginner to advanced
                level.
              </p>
            </div>
            <div className="gh-hero-icon">⌨️</div>
          </div>

          <div className="gh-progress-card">
            <div className="gh-progress-top">
              <div>
                <h3>Your overall progress</h3>
                <p>
                  {completedCount} of {totalTopics} topics completed
                </p>
              </div>
              <strong>{overallProgress}%</strong>
            </div>
            <div className="gh-progress-track">
              <div
                className="gh-progress-fill"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>

          <div style={{ margin: '20px 0' }}>
            <button
              type="button"
              className="gh-complete-button"
              onClick={() => setPage('report')}
              style={{ padding: '13px 22px' }}
            >
              📊 View Git & GitHub Monthly Report
            </button>
          </div>

          <div className="gh-section-heading">
            <div>
              <h2>Learning Roadmap</h2>
              <p>Choose a step to view its subtopics.</p>
            </div>
            <span className="gh-step-count">{roadmap.length} STEPS</span>
          </div>

          <div className="gh-roadmap-grid">
            {roadmap.map((step) => {
              const progress = stepProgress(step);

              return (
                <button
                  className="gh-step-card"
                  key={step.id}
                  onClick={() => openStep(step)}
                >
                  <div className="gh-step-card-top">
                    <span className="gh-step-icon">{step.icon}</span>
                    <span className="gh-level">{step.level}</span>
                  </div>
                  <span className="gh-step-number">
                    STEP {String(step.id).padStart(2, '0')}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <div className="gh-card-progress">
                    <div className="gh-card-progress-label">
                      <span>
                        {progress.done}/{progress.total} completed
                      </span>
                      <span>{progress.percent}%</span>
                    </div>
                    <div className="gh-progress-track">
                      <div
                        className="gh-progress-fill"
                        style={{ width: `${progress.percent}%` }}
                      />
                    </div>
                  </div>
                  <span className="gh-open-step">
                    Open step <span>→</span>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {page === 'report' && (
        <>
          <button className="gh-back-button" onClick={() => setPage('home')}>
            ← Back to Git & GitHub Learning
          </button>

          <div className="gh-lesson-header">
            <span className="gh-eyebrow">YOUR LEARNING PERFORMANCE</span>
            <h1>Git & GitHub Monthly Report</h1>
            <p>
              Track your learning progress and practical sessions month by
              month.
            </p>
          </div>

          <div className="gh-lesson-card" style={{ marginTop: 20 }}>
            <div style={{ marginBottom: 20 }}>
              <label
                htmlFor="gh-report-month"
                style={{ display: 'block', fontWeight: 600, marginBottom: 8 }}
              >
                Select report month
              </label>
              <input
                id="gh-report-month"
                type="month"
                value={selectedMonth}
                onChange={(event) => setSelectedMonth(event.target.value)}
                style={{
                  padding: '12px',
                  border: '1px solid #ccc',
                  borderRadius: 8,
                  maxWidth: 250,
                  width: '100%',
                }}
              />
              <h2 style={{ marginTop: 15 }}>{formatMonth(selectedMonth)}</h2>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
                gap: 14,
                marginBottom: 25,
              }}
            >
              <div className="gh-progress-card">
                <h3>Topics completed</h3>
                <strong style={{ fontSize: 28 }}>{monthCompletedTopics}</strong>
                <p>Completed this month</p>
              </div>

              <div className="gh-progress-card">
                <h3>Learning progress</h3>
                <strong style={{ fontSize: 28 }}>{monthProgress}%</strong>
                <p>Of the full roadmap</p>
              </div>

              <div className="gh-progress-card">
                <h3>Practice sessions</h3>
                <strong style={{ fontSize: 28 }}>{monthSessions.length}</strong>
                <p>Sessions recorded</p>
              </div>

              <div className="gh-progress-card">
                <h3>Practice days</h3>
                <strong style={{ fontSize: 28 }}>{monthPracticeDays}</strong>
                <p>Different days practised</p>
              </div>

              <div className="gh-progress-card">
                <h3>Total practice time</h3>
                <strong style={{ fontSize: 28 }}>
                  {monthHours}h {remainingMinutes}m
                </strong>
                <p>{monthMinutes} minutes in total</p>
              </div>
            </div>

            <h2>📈 Monthly topic progress</h2>
            <p>
              {monthCompletedTopics} topics marked complete during{' '}
              {formatMonth(selectedMonth)}.
            </p>
            <div
              className="gh-progress-track"
              style={{ margin: '15px 0 25px' }}
            >
              <div
                className="gh-progress-fill"
                style={{ width: `${monthProgress}%` }}
              />
            </div>

            <div className="gh-practice-box" style={{ marginBottom: 25 }}>
              <h2>📝 Record a practice session</h2>
              <p>Add the time you spent learning Git or GitHub.</p>

              <form onSubmit={addPracticeSession}>
                <div style={{ display: 'grid', gap: 15 }}>
                  <div>
                    <label
                      htmlFor="gh-practice-date"
                      style={{
                        display: 'block',
                        fontWeight: 600,
                        marginBottom: 6,
                      }}
                    >
                      Practice date
                    </label>
                    <input
                      id="gh-practice-date"
                      type="date"
                      value={practiceDate}
                      onChange={(event) => setPracticeDate(event.target.value)}
                      required
                      style={{
                        width: '100%',
                        maxWidth: 350,
                        padding: 11,
                        border: '1px solid #ccc',
                        borderRadius: 8,
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gh-practice-minutes"
                      style={{
                        display: 'block',
                        fontWeight: 600,
                        marginBottom: 6,
                      }}
                    >
                      Practice time (minutes)
                    </label>
                    <input
                      id="gh-practice-minutes"
                      type="number"
                      min="1"
                      value={practiceMinutes}
                      onChange={(event) =>
                        setPracticeMinutes(event.target.value)
                      }
                      required
                      style={{
                        width: '100%',
                        maxWidth: 350,
                        padding: 11,
                        border: '1px solid #ccc',
                        borderRadius: 8,
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gh-practice-note"
                      style={{
                        display: 'block',
                        fontWeight: 600,
                        marginBottom: 6,
                      }}
                    >
                      What did you learn today?
                    </label>
                    <textarea
                      id="gh-practice-note"
                      rows="4"
                      value={practiceNote}
                      onChange={(event) => setPracticeNote(event.target.value)}
                      placeholder="Example: Practised git init, git add and git commit..."
                      style={{
                        width: '100%',
                        padding: 11,
                        border: '1px solid #ccc',
                        borderRadius: 8,
                        resize: 'vertical',
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="gh-complete-button"
                    style={{ padding: '12px 20px', width: 'fit-content' }}
                  >
                    + Save Practice Session
                  </button>
                </div>
              </form>
            </div>

            <h2>📅 Practice history</h2>
            <p>Your recorded sessions for {formatMonth(selectedMonth)}.</p>

            {monthSessions.length === 0 ? (
              <div
                style={{
                  padding: 20,
                  textAlign: 'center',
                  border: '1px dashed #bbb',
                  borderRadius: 10,
                  marginTop: 15,
                }}
              >
                <p>No practice sessions recorded for this month yet.</p>
                <p>Record your first session above!</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 12, marginTop: 15 }}>
                {monthSessions.map((session) => (
                  <div
                    key={session.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 15,
                      flexWrap: 'wrap',
                      padding: 15,
                      border: '1px solid #ddd',
                      borderRadius: 10,
                    }}
                  >
                    <div>
                      <strong>{formatDate(session.date)}</strong>
                      <p style={{ margin: '5px 0' }}>
                        ⏱️ {session.minutes} minutes
                      </p>
                      {session.note && (
                        <p style={{ margin: '5px 0' }}>{session.note}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteSession(session.id)}
                      style={{
                        padding: '8px 12px',
                        border: '1px solid #dc3545',
                        color: '#dc3545',
                        background: 'transparent',
                        borderRadius: 7,
                        cursor: 'pointer',
                      }}
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}

            <p
              className="gh-saved-note"
              style={{ display: 'block', marginTop: 20 }}
            >
              Your practice sessions and report are saved automatically in this
              browser.
            </p>
          </div>
        </>
      )}

      {page === 'step' && selectedStep && (
        <>
          <button className="gh-back-button" onClick={goBack}>
            ← Back to roadmap
          </button>

          <div className="gh-page-heading">
            <span className="gh-large-icon">{selectedStep.icon}</span>
            <div>
              <span className="gh-eyebrow">
                STEP {String(selectedStep.id).padStart(2, '0')} ·{' '}
                {selectedStep.level}
              </span>
              <h1>{selectedStep.title}</h1>
              <p>{selectedStep.description}</p>
            </div>
          </div>

          <div className="gh-step-summary">
            <div>
              <strong>
                {stepProgress(selectedStep).done}/
                {stepProgress(selectedStep).total}
              </strong>
              <span>Topics completed</span>
            </div>
            <div className="gh-progress-track">
              <div
                className="gh-progress-fill"
                style={{ width: `${stepProgress(selectedStep).percent}%` }}
              />
            </div>
            <strong>{stepProgress(selectedStep).percent}%</strong>
          </div>

          <div className="gh-section-heading">
            <div>
              <h2>Subtopics</h2>
              <p>Open each topic to learn. Tick it when you finish.</p>
            </div>
          </div>

          <div className="gh-topic-list">
            {selectedStep.topics.map((topic, index) => {
              const isDone = !!completed[`${selectedStep.id}-${topic.title}`];

              return (
                <div
                  className={`gh-topic-row ${isDone ? 'is-complete' : ''}`}
                  key={topic.title}
                >
                  <button
                    className="gh-topic-open"
                    onClick={() => openTopic(topic)}
                  >
                    <span className="gh-topic-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="gh-topic-text">
                      <strong>{topic.title}</strong>
                      <small>
                        {topic.commands
                          ? `${topic.commands.length} commands to learn`
                          : 'Open lesson and practical exercise'}
                      </small>
                    </span>
                    <span className="gh-topic-arrow">→</span>
                  </button>

                  <label className="gh-check-label">
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggleComplete(selectedStep, topic)}
                    />
                    <span>{isDone ? 'Completed' : 'Mark done'}</span>
                  </label>
                </div>
              );
            })}
          </div>
        </>
      )}

      {page === 'lesson' && selectedStep && selectedTopic && (
        <>
          <button className="gh-back-button" onClick={goBack}>
            ← Back to {selectedStep.title}
          </button>

          <div className="gh-lesson-header">
            <span className="gh-eyebrow">
              STEP {String(selectedStep.id).padStart(2, '0')} · LESSON
            </span>
            <h1>{selectedTopic.title}</h1>
            <p>{selectedStep.title}</p>
          </div>

          <div className="gh-lesson-card">
            <h2>📖 Explanation</h2>
            <p className="gh-lesson-description">{selectedTopic.description}</p>

            {selectedTopic.example && (
              <div className="gh-example-box">
                <h3>Example</h3>
                <pre>{selectedTopic.example}</pre>
              </div>
            )}

            {selectedTopic.commands && (
              <div className="gh-command-area">
                <h2>⌨️ Git commands</h2>
                <p>Search the commands and copy them for practice.</p>

                <input
                  className="gh-command-search"
                  type="search"
                  placeholder="Search commands..."
                  value={commandSearch}
                  onChange={(event) => setCommandSearch(event.target.value)}
                />

                <div className="gh-command-list">
                  {filteredCommands.map(([command, description]) => (
                    <div className="gh-command-item" key={command}>
                      <div>
                        <code>{command}</code>
                        <p>{description}</p>
                      </div>
                      <button
                        onClick={() => navigator.clipboard?.writeText(command)}
                        className="gh-copy-button"
                        type="button"
                      >
                        Copy
                      </button>
                    </div>
                  ))}

                  {filteredCommands.length === 0 && (
                    <p>No matching commands found.</p>
                  )}
                </div>
              </div>
            )}

            {selectedTopic.task && (
              <div className="gh-practice-box">
                <h2>🎯 Your task</h2>
                <p>{selectedTopic.task}</p>
              </div>
            )}

            <div className="gh-notes-box">
              <h2>📝 My notes</h2>
              <p>Write what you learned or save questions for later.</p>

              <textarea
                value={notes[lessonKey] || ''}
                onChange={(event) =>
                  setNotes((previous) => ({
                    ...previous,
                    [lessonKey]: event.target.value,
                  }))
                }
                placeholder="Write your notes here..."
                rows="5"
              />

              <span className="gh-saved-note">
                Your notes are saved automatically.
              </span>
            </div>

            <div className="gh-finish-row">
              <div>
                <strong>Have you finished this topic?</strong>
                <p>Mark it complete to update your roadmap progress.</p>
              </div>

              <button
                className={`gh-complete-button ${
                  completed[lessonKey] ? 'done' : ''
                }`}
                onClick={() => toggleComplete(selectedStep, selectedTopic)}
              >
                {completed[lessonKey] ? '✓ Completed' : 'Mark as completed'}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
