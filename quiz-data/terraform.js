// Terraform Associate (004): own practice questions, not real exam questions
window.QUIZ_DATA = [
  {cat:"IaC concepts", q:"What is infrastructure as code?",
   opts:["Describing infrastructure in files that tools apply", "Buying servers with a program from a vendor", "Clicking through a console with a detailed checklist", "Drawing infrastructure in a tool for diagrams"],
   ans:0, exp:"The files can be reviewed, versioned and used again. The tool makes the real infrastructure match them."},

  {cat:"IaC concepts", q:"What does \"declarative\" mean for Terraform?",
   opts:["You describe the steps, and a person carries them out", "You write a loop that calls the API until it succeeds", "You write each step in the order in which it must run", "You describe the result, and Terraform finds the steps"],
   ans:3, exp:"You say \"three servers of this kind\". Terraform compares this with what exists and works out what to do."},

  {cat:"IaC concepts", q:"Why is infrastructure as code better than manual changes for a disaster?",
   opts:["The data in the databases is copied automatically", "The provider can never have an outage any more", "The same setup can be built again from the files", "The servers repair their own broken disks"],
   ans:2, exp:"The configuration is a tested description of the environment. The data itself still needs backups."},

  {cat:"IaC concepts", q:"What does it mean that Terraform is idempotent?",
   opts:["Applying the code always creates new resources", "Applying the code deletes all manual changes first", "Applying the code works only one single time", "Applying the same code again changes nothing"],
   ans:3, exp:"If the real infrastructure already matches the configuration, the plan is empty."},

  {cat:"IaC concepts", q:"What is the main benefit of keeping Terraform code in Git?",
   opts:["Changes have a history and can be reviewed", "Changes are applied without any credentials", "The code runs faster on all computers", "The state file no longer has to be protected"],
   ans:0, exp:"Colleagues see each change before it is applied, and you can find out who changed what and why. State files do not belong in Git."},

  {cat:"IaC concepts", q:"How can Terraform manage several clouds at once?",
   opts:["Through one API that all clouds share", "Through a provider for each platform", "Through a converter from AWS to Azure", "Through a copy of Terraform for each cloud"],
   ans:1, exp:"Each provider translates resources into the API of its platform. The workflow is the same, but the resource types differ."},

  {cat:"IaC concepts", q:"Does the same Terraform resource block create a server on AWS and on Azure?",
   opts:["Yes, if both providers are in the same folder", "No, Terraform supports only one cloud per company", "No, each provider has its own resource types", "Yes, but only for small types of servers"],
   ans:2, exp:"<code>aws_instance</code> works only on AWS. What you use again is the language, the workflow and the knowledge."},

  {cat:"IaC concepts", q:"Which of these can Terraform manage besides cloud servers?",
   opts:["Only networks, disks and load balancers", "DNS records, GitHub teams and SaaS settings", "Only things that run on a virtual machine", "Only resources that belong to one cloud provider"],
   ans:1, exp:"Whatever has an API and a provider can be managed: Kubernetes, Datadog, Cloudflare and many more."},

  {cat:"IaC concepts", q:"A colleague changed a server by hand. What is the problem with this?",
   opts:["The code and the real setup are now different", "The provider removes the server from its list", "The server can no longer be reached by users", "Terraform deletes the server within an hour"],
   ans:0, exp:"This is called drift. The next plan may undo the change, or the change is lost when the server is built again."},

  {cat:"IaC concepts", q:"What does an \"immutable infrastructure\" approach do for a new version?",
   opts:["It replaces servers instead of changing them", "It copies the settings by hand to each server", "It blocks all changes for at least one year", "It changes servers but never replaces them"],
   ans:0, exp:"New servers are created from a new image, and old ones are removed. This avoids servers that slowly become different."},

  {cat:"IaC concepts", q:"How does Terraform differ from a tool like Ansible in its main purpose?",
   opts:["It can only be used by people with admin rights", "It needs an agent on each of the servers", "It works only with servers that somebody has set up before", "It creates infrastructure, not mainly software settings"],
   ans:3, exp:"Terraform is strong in creating and changing resources with a state. Ansible is strong in configuring systems that exist. Many teams use both."},

  {cat:"IaC concepts", q:"How does infrastructure as code help with test environments?",
   opts:["Tests are no longer needed for the application", "One environment is shared by all teams for ever", "One configuration creates several equal environments", "Each environment is built by hand from a picture"],
   ans:2, exp:"Use the same code with other variables. This removes the classic \"it worked in test\" surprises."},

  {cat:"Providers and state basics", q:"What is a provider in Terraform?",
   opts:["A company that sells licenses for Terraform", "A file with the values of all variables", "A server on which the state file is stored", "A plugin that talks to the API of a platform"],
   ans:3, exp:"Providers define the resource types and data sources, and are released separately from Terraform itself."},

  {cat:"Providers and state basics", q:"Where do you state which providers and versions a configuration needs?",
   opts:["In the state file, under the name of the provider", "In <code>required_providers</code> in the <code>terraform</code> block", "In the <code>provider</code> block, as a list of versions", "In the <code>terraform.tfvars</code> file, as variables"],
   ans:1, exp:"Each entry has a <code>source</code>, such as <code>hashicorp/aws</code>, and a <code>version</code>. The <code>provider</code> block sets things like the Region."},

  {cat:"Providers and state basics", q:"What does the version constraint <code>~&gt; 5.2</code> allow?",
   opts:["Only exactly version 5.2", "Only 5.2.x, but not 5.3", "5.2 and newer, but not 6.0", "5.2 and newer, also 6.0"],
   ans:2, exp:"The last number may grow. So <code>~&gt; 5.2</code> allows 5.9, while <code>~&gt; 5.2.0</code> allows only 5.2.x."},

  {cat:"Providers and state basics", q:"What does the version constraint <code>~&gt; 5.2.1</code> allow?",
   opts:["Only the exact version 5.2.1", "All versions that are older than 5.2.1", "5.2.1 up to, but not including, 5.3.0", "5.2.1 up to, but not including, 6.0.0"],
   ans:2, exp:"Only the last number may grow. Compare it with <code>~&gt; 5.2</code>, which also allows 5.3 and 5.9."},

  {cat:"Providers and state basics", q:"What is the file <code>.terraform.lock.hcl</code> for?",
   opts:["It holds the passwords of the providers in secret", "It fixes the chosen provider versions and checksums", "It lists all of the resources that Terraform has made", "It stops others from running an apply at the same time"],
   ans:1, exp:"Everybody in the team gets the same provider versions. It has nothing to do with state locking."},

  {cat:"Providers and state basics", q:"Should <code>.terraform.lock.hcl</code> be committed to Git?",
   opts:["No, since it contains the state", "Yes, but only for public modules", "Yes, so that all use the same providers", "No, since it is created anew by each plan"],
   ans:2, exp:"The folder <code>.terraform/</code>, on the other hand, holds downloads and should be ignored."},

  {cat:"Providers and state basics", q:"How do you move to a newer provider version that your constraint allows?",
   opts:["Run <code>terraform fmt -recursive</code>", "Delete the state and run a plan", "Run <code>terraform apply -refresh</code>", "Run <code>terraform init -upgrade</code>"],
   ans:3, exp:"Without <code>-upgrade</code>, <code>init</code> keeps the version from the lock file. The new version is then written into the lock file."},

  {cat:"Providers and state basics", q:"Where does Terraform look for a provider with the source <code>hashicorp/aws</code>?",
   opts:["In the home folder of the root user", "In the GitHub account of the user", "In the state file of the last run", "In the public Terraform Registry"],
   ans:3, exp:"The full address is <code>registry.terraform.io/hashicorp/aws</code>. The parts are host name, namespace and type."},

  {cat:"Providers and state basics", q:"You need resources in two AWS Regions in one configuration. How do you do it?",
   opts:["Two <code>provider</code> blocks, one with an <code>alias</code>", "Two state files with the same name", "Two <code>terraform</code> blocks, one for each Region", "One <code>provider</code> block with a list of Regions"],
   ans:0, exp:"The block without an alias is the default. The other one is chosen with <code>provider = aws.west</code> in the resource."},

  {cat:"Providers and state basics", q:"How does a resource choose a provider configuration with the alias <code>west</code>?",
   opts:["<code>provider = aws.west</code>", "<code>region = provider.west</code>", "<code>alias = \"west\"</code>", "<code>provider = \"west\"</code>"],
   ans:0, exp:"The value is a reference, not a string. Without this argument, the resource uses the default configuration."},

  {cat:"Providers and state basics", q:"How do you give a module a provider with an alias?",
   opts:["With a <code>provider</code> block inside of the state", "With a <code>providers</code> map in the <code>module</code> block", "With an output that has the provider's name", "With an environment variable per module"],
   ans:1, exp:"Example: <code>providers = { aws = aws.west }</code>. Default providers are handed down automatically, but aliased ones are not."},

  {cat:"Providers and state basics", q:"What should you avoid when you give credentials to a provider?",
   opts:["Writing them into the <code>.tf</code> files", "Using a role with short-lived access", "Using a shared credentials file", "Using environment variables"],
   ans:0, exp:"Files with secrets end up in Git. Better are environment variables, roles, or OIDC in a pipeline."},

  {cat:"Providers and state basics", q:"What does Terraform use the state for?",
   opts:["To format the configuration files", "To keep a backup of the databases", "To link the code to the real resources", "To store the history of all Git commits"],
   ans:2, exp:"The state maps <code>aws_instance.web</code> to a real ID. It also stores attributes and dependencies."},

  {cat:"Providers and state basics", q:"In which format is the local state stored?",
   opts:["YAML, in <code>terraform.yaml</code>", "HCL, in <code>terraform.tfvars</code>", "Binary, in <code>.terraform.lock.hcl</code>", "JSON, in <code>terraform.tfstate</code>"],
   ans:3, exp:"You can read it, but you should not edit it by hand. Use the <code>terraform state</code> commands."},

  {cat:"Providers and state basics", q:"Why does a state file need protection?",
   opts:["It contains the source code of Terraform", "It can contain secrets in plain text", "It can be opened only one single time", "It contains the license of the provider"],
   ans:1, exp:"A database password in a resource is stored in the state, even when it is marked as sensitive. Encrypt the storage and limit the access."},

  {cat:"Providers and state basics", q:"Can Terraform manage an existing resource that is not in its state?",
   opts:["No, it must be imported first", "Yes, if the name is the same", "No, this is never possible", "Yes, it finds all resources by itself"],
   ans:0, exp:"Terraform only knows what is in its state. Without an import, it would try to create the resource again."},

  {cat:"Providers and state basics", q:"What is stored in the folder <code>.terraform</code>?",
   opts:["The passwords of all users", "Downloaded providers and modules", "The plans of the last month", "The documentation of the project"],
   ans:1, exp:"<code>terraform init</code> creates it. It can be deleted at any time and built again."},

  {cat:"Providers and state basics", q:"What happens if you change the <code>source</code> of a provider and run a plan at once?",
   opts:["Terraform deletes the old resources", "Terraform ignores the new source", "Terraform downloads it during the plan", "Terraform asks you to run <code>init</code> again"],
   ans:3, exp:"Providers and modules are installed only by <code>init</code> (or by <code>terraform get</code> for modules)."},

  {cat:"Providers and state basics", q:"Which command shows which providers a configuration and its modules need?",
   opts:["<code>terraform workspace list</code>", "<code>terraform console</code>", "<code>terraform providers</code>", "<code>terraform output</code>"],
   ans:2, exp:"It prints a tree with the modules and their provider requirements."},

  {cat:"Providers and state basics", q:"Who can publish a provider in the public Terraform Registry?",
   opts:["Only customers of HCP Terraform", "Only the company HashiCorp itself", "Only the three largest cloud providers", "HashiCorp, partners and the community"],
   ans:3, exp:"The registry marks providers as official, partner or community, so that you can see who looks after them."},

  {cat:"Providers and state basics", q:"What does <code>required_version</code> in the <code>terraform</code> block do?",
   opts:["It limits which Terraform versions may run", "It sets the version number of your module", "It sets the version of all the providers", "It installs the right version of Terraform"],
   ans:0, exp:"If your version does not match, Terraform stops with an error. It does not download another one."},

  {cat:"Providers and state basics", q:"A configuration has two aliased providers, but no default <code>provider</code> block. What does Terraform do for resources without <code>provider</code>?",
   opts:["It takes both and creates two resources", "It takes the first alias in the file", "It assumes an empty default configuration", "It asks which alias you would like to use"],
   ans:2, exp:"An empty default often fails, for example since no Region is set. Give the argument for each resource, or add a default block."},

  {cat:"Providers and state basics", q:"Which part of a provider address is <code>hashicorp</code> in <code>registry.terraform.io/hashicorp/random</code>?",
   opts:["The host name", "The namespace", "The version", "The type"],
   ans:1, exp:"The namespace is the organization that publishes the provider. <code>random</code> is the type."},

  {cat:"Providers and state basics", q:"How do you make Terraform use a provider from a company-internal mirror?",
   opts:["Set <code>provider_installation</code> in the CLI configuration", "Set <code>backend</code> in the <code>terraform</code> block of the module", "Set <code>depends_on</code> in each of the resources", "Set <code>alias</code> in each <code>provider</code> block of the project"],
   ans:0, exp:"The CLI configuration file (<code>.terraformrc</code>) can define a file system or network mirror. This also helps without internet access."},

  {cat:"Providers and state basics", q:"What is a data source of a provider for?",
   opts:["Deleting things that are not used", "Storing the state of the resources", "Creating things that do not exist yet", "Reading things that exist already"],
   ans:3, exp:"Example: <code>data \"aws_ami\"</code> looks up an image. A resource creates and manages, a data source only reads."},

  {cat:"Providers and state basics", q:"Is the Terraform language only for cloud providers with an official partnership?",
   opts:["Yes, all others need a contract with HashiCorp", "No, anybody can write a provider with the plugin SDK", "Yes, except for providers that are written in Python", "No, but other providers cannot create any resources"],
   ans:1, exp:"Providers are normal programs, written in Go. You can also write one for the internal API of your company."},

  {cat:"Providers and state basics", q:"What happens when two resources of one configuration use different providers, and one needs the other's output?",
   opts:["Terraform stops, as this is not allowed", "Terraform needs two separate states", "Terraform creates both at the same moment", "Terraform orders them by the reference"],
   ans:3, exp:"Example: a DNS record in Cloudflare can use the address of an AWS load balancer. The dependency graph covers all providers."},

  {cat:"Providers and state basics", q:"Which statement about provider versions in modules is right?",
   opts:["Shared modules should fix one exact version", "Shared modules must not name any provider", "Shared modules should set a minimum version", "Shared modules bring their own lock file"],
   ans:2, exp:"All modules of a configuration share one version of a provider. A module with an exact version often blocks the others."},

  {cat:"Core workflow", q:"What are the three steps of the core Terraform workflow?",
   opts:["Write, plan, apply", "Init, import, destroy", "Pull, merge, push", "Build, test, release"],
   ans:0, exp:"You write the code, look at what would change, and then apply it. <code>init</code> prepares the folder once."},

  {cat:"Core workflow", q:"What must you run first in a new folder with Terraform code?",
   opts:["<code>terraform apply</code>", "<code>terraform init</code>", "<code>terraform validate</code>", "<code>terraform plan</code>"],
   ans:1, exp:"<code>init</code> downloads providers and modules and sets up the backend. It is safe to run it several times."},

  {cat:"Core workflow", q:"What does <code>terraform init</code> NOT do?",
   opts:["Download the modules", "Set up the backend for the state", "Download the providers", "Create the resources in the cloud"],
   ans:3, exp:"Only <code>apply</code> creates resources. <code>init</code> just prepares the working directory."},

  {cat:"Core workflow", q:"What does <code>terraform validate</code> check?",
   opts:["Whether the credentials for the cloud are valid", "Syntax and internal consistency of the code", "Whether the costs are within the budget", "Whether the resources exist in the cloud"],
   ans:1, exp:"It does not contact the cloud APIs or the state, but needs an initialized folder. So a valid code can still fail when it is applied."},

  {cat:"Core workflow", q:"What does <code>terraform plan</code> do?",
   opts:["It creates the resources and shows the result", "It deletes resources that are not used", "It shows what would change, without changing it", "It checks only the format of the files"],
   ans:2, exp:"It reads the current state of the resources, compares it with the code, and prints the difference."},

  {cat:"Core workflow", q:"What does <code>terraform fmt</code> do?",
   opts:["It checks the types of all variables", "It creates a document from the code", "It removes unused resources from the files", "It rewrites files in the standard format"],
   ans:3, exp:"Use <code>terraform fmt -check</code> in a pipeline to fail when files are not formatted, and <code>-recursive</code> for folders below."},

  {cat:"Core workflow", q:"What does <code>-/+</code> in a plan mean?",
   opts:["The resource is moved to another state", "The resource is destroyed and created again", "The resource is changed without a new one", "The resource is only read by Terraform"],
   ans:1, exp:"A change that cannot be made in place forces a replacement. The plan marks the reason with \"forces replacement\"."},

  {cat:"Core workflow", q:"What does <code>~</code> in front of a resource in a plan mean?",
   opts:["It is updated in place", "It is created for the first time", "It is imported from the cloud", "It is destroyed for good"],
   ans:0, exp:"<code>+</code> means create, <code>-</code> destroy, <code>~</code> change in place, <code>-/+</code> replace, and <code>&lt;=</code> read a data source."},

  {cat:"Core workflow", q:"How do you make sure that exactly the reviewed plan is applied?",
   opts:["Run the plan twice before each apply", "Copy the plan into a chat and apply again", "Save it with <code>-out</code> and apply that file", "Use <code>apply</code> with the option <code>-target</code>"],
   ans:2, exp:"<code>terraform plan -out=tfplan</code>, then <code>terraform apply tfplan</code>. No new question is asked, as the plan was already reviewed."},

  {cat:"Core workflow", q:"What does <code>terraform apply</code> do when you give it no plan file?",
   opts:["It makes a new plan and asks for a yes", "It applies the last plan of the team", "It stops with an error message", "It applies at once, without any question"],
   ans:0, exp:"With <code>-auto-approve</code>, the question is skipped. Use that only in a safe pipeline."},

  {cat:"Core workflow", q:"A saved plan is a day old, and the state has changed. What happens on apply?",
   opts:["Terraform refuses it, as the plan is stale", "Terraform applies it and ignores the changes", "Terraform changes the plan without asking", "Terraform destroys the changed resources"],
   ans:0, exp:"The plan belongs to a certain version of the state. Make a new plan."},

  {cat:"Core workflow", q:"What does <code>terraform destroy</code> do?",
   opts:["It removes the providers from the folder", "It removes only the local state file", "It removes all resources that this state manages", "It removes all resources that are in the cloud account"],
   ans:2, exp:"It is the same as <code>terraform apply -destroy</code>. Resources from other states or made by hand stay."},

  {cat:"Core workflow", q:"How do you see what a destroy would remove, without doing it?",
   opts:["<code>terraform validate -destroy</code>", "<code>terraform show -destroy</code>", "<code>terraform state rm</code>", "<code>terraform plan -destroy</code>"],
   ans:3, exp:"The plan lists all resources with a minus sign. Nothing is changed."},

  {cat:"Core workflow", q:"How do you remove one resource for good?",
   opts:["Delete its line from the lock file and run <code>init</code>", "Delete its block from the code and apply", "Delete the provider block and run <code>validate</code>", "Delete it in the console and never run a plan"],
   ans:1, exp:"Terraform sees that the state has something that the code no longer has, and plans to destroy it."},

  {cat:"Core workflow", q:"How do you force one healthy resource to be created again?",
   opts:["<code>terraform init -reconfigure</code>", "<code>terraform state show aws_instance.web</code>", "<code>terraform apply -upgrade=\"aws_instance.web\"</code>", "<code>terraform apply -replace=\"aws_instance.web\"</code>"],
   ans:3, exp:"<code>-replace</code> shows the replacement in the plan. It took the place of the older command <code>terraform taint</code>."},

  {cat:"Core workflow", q:"What is <code>-target</code> good for?",
   opts:["For choosing the backend of the state", "For rare cases, such as fixing an error", "For choosing the Region of a provider", "For each normal apply, to save some time"],
   ans:1, exp:"It limits a plan to some resources and what they depend on. Used often, it leaves the code and the real setup out of step."},

  {cat:"Core workflow", q:"What does <code>terraform plan -refresh-only</code> show?",
   opts:["Changes in the format of the files", "Changes in the versions of the providers", "Changes that were made outside of Terraform", "Changes that are new in the code since yesterday"],
   ans:2, exp:"It compares the state with the real resources. If you apply it, only the state is updated, not the infrastructure."},

  {cat:"Core workflow", q:"What does the exit code 2 of <code>terraform plan -detailed-exitcode</code> mean?",
   opts:["The plan has failed with an error", "The plan worked, and nothing changes", "The plan worked, and there are changes", "The plan was stopped by the user"],
   ans:2, exp:"0 means no changes, 1 means an error, 2 means changes. Pipelines use this, for example to detect drift each night."},

  {cat:"Core workflow", q:"How many resources does Terraform handle at the same time by default?",
   opts:["50", "1", "100", "10"],
   ans:3, exp:"Change it with <code>-parallelism=n</code>. A smaller number helps when an API limits your requests."},

  {cat:"Core workflow", q:"An apply fails after 3 of 5 resources. What happens to the 3?",
   opts:["They stay, and they are in the state", "They are destroyed at the next plan", "They are rolled back automatically", "They stay, but Terraform forgets them"],
   ans:0, exp:"Terraform has no rollback. Fix the cause and apply again: only the missing resources are created."},

  {cat:"Core workflow", q:"How does Terraform mark a resource whose creation has failed halfway, for example in a provisioner?",
   opts:["As tainted, so it is replaced next time", "As locked, so nobody may change it", "As imported, so it is only read next time", "As deleted, so it is ignored next time"],
   ans:0, exp:"The resource exists, but may not be complete. The next plan shows a replacement."},

  {cat:"Core workflow", q:"How do you run Terraform in a pipeline without questions?",
   opts:["Use <code>terraform login</code> before each step", "Use <code>-verbose=false</code> and a new state", "Use <code>-input=false</code> and a saved plan", "Use <code>terraform console</code> with a script"],
   ans:2, exp:"With <code>-input=false</code>, a missing variable leads to an error instead of a question that nobody answers."},

  {cat:"Core workflow", q:"What does <code>terraform show tfplan</code> do with a saved plan file?",
   opts:["It applies the plan without a question", "It prints the plan in a readable form", "It compares the plan with an older one", "It deletes the plan from the folder"],
   ans:1, exp:"A plan file is binary. <code>terraform show -json tfplan</code> gives JSON, which policy tools can check."},

  {cat:"Core workflow", q:"Does a plan contain sensitive data?",
   opts:["Yes, the plan file can contain secrets", "Yes, but only when the state is local", "No, all secrets are removed from the file", "No, it contains only resource names"],
   ans:0, exp:"Values that are hidden on the screen are still in the file. Treat plan files like state files."},

  {cat:"Core workflow", q:"What does \"(known after apply)\" in a plan mean?",
   opts:["The value is wrong and has to be changed", "The value was entered by hand in the console", "The value is set only when the resource is made", "The value is secret and will never be shown to you"],
   ans:2, exp:"Examples are IDs and IP addresses. The provider knows them only after the creation."},

  {cat:"Core workflow", q:"In which order does Terraform destroy resources?",
   opts:["In the order in which they stand in the file", "In the reverse order of their dependencies", "In the order of their names, from A to Z", "In the same order in which they were created"],
   ans:1, exp:"A server in a subnet is removed before the subnet, as the subnet cannot be deleted while it is used."},

  {cat:"Core workflow", q:"Why should you run <code>terraform plan</code> in a pull request?",
   opts:["The provider needs a review by GitHub", "The resources are created before the review", "The state is deleted before the merge", "Reviewers see the effect, not only the code"],
   ans:3, exp:"A small change in the code can replace a database. The plan makes this visible before the merge."},

  {cat:"Core workflow", q:"What does <code>terraform init -reconfigure</code> do?",
   opts:["It moves the state from the old to the new backend", "It deletes all of the resources in the old backend", "It downloads newer versions of all the providers", "It sets up the backend again without moving the state"],
   ans:3, exp:"Use <code>-migrate-state</code> if the existing state should be copied to the new backend."},

  {cat:"Core workflow", q:"Which files does Terraform read in a folder?",
   opts:["All files that end with <code>.tf</code> or <code>.tf.json</code>", "All files, also in the folders below", "Only the file with the name <code>main.tf</code>", "Only the files named in <code>terraform.tfvars</code>"],
   ans:0, exp:"The names and the order do not matter, as all files are read as one. Folders below are used only when they are called as modules."},

  {cat:"Core workflow", q:"What is <code>terraform console</code> for?",
   opts:["Starting a server for the state file", "Trying out expressions and functions", "Showing the logs of the last apply", "Opening the web page of the cloud provider"],
   ans:1, exp:"Example: type <code>cidrsubnet(\"10.0.0.0/16\", 8, 1)</code> and see <code>10.0.1.0/24</code>."},

  {cat:"Core workflow", q:"What do you use to write tests for a Terraform module?",
   opts:["<code>terraform test</code> with <code>.tftest.hcl</code> files", "<code>terraform fmt</code> with <code>.test.tf</code> files", "<code>terraform get</code> with <code>.lock.hcl</code> files", "<code>terraform graph</code> with <code>.dot</code> files"],
   ans:0, exp:"Each <code>run</code> block makes a plan or an apply and checks conditions. Resources that a test has created are removed at the end."},

  {cat:"Core workflow", q:"You want to see the dependencies of all resources as a picture. Which command helps?",
   opts:["<code>terraform refresh</code>", "<code>terraform output</code>", "<code>terraform providers</code>", "<code>terraform graph</code>"],
   ans:3, exp:"It prints the graph in the DOT format. A tool such as Graphviz makes a picture from it."},

  {cat:"Configuration", q:"What is the difference between a <code>resource</code> and a <code>data</code> block?",
   opts:["One is for AWS, the other is for all other clouds", "One is stored in Git, the other only in the state", "One manages something, the other only reads it", "One is for servers, the other is for databases"],
   ans:2, exp:"A resource is created, changed and destroyed by Terraform. A data source looks up something that exists already."},

  {cat:"Configuration", q:"What is the address of <code>resource \"aws_instance\" \"web\" {}</code>?",
   opts:["<code>aws.instance.web</code>", "<code>aws_instance.web</code>", "<code>resource.web</code>", "<code>web.aws_instance</code>"],
   ans:1, exp:"The type and the name together must be unique in a module. For a data source, put <code>data.</code> in front."},

  {cat:"Configuration", q:"How do you refer to the ID of <code>data \"aws_vpc\" \"main\"</code>?",
   opts:["<code>data.main.id</code>", "<code>var.aws_vpc.main.id</code>", "<code>data.aws_vpc.main.id</code>", "<code>aws_vpc.main.id</code>"],
   ans:2, exp:"Without <code>data.</code>, Terraform would look for a resource with this name."},

  {cat:"Configuration", q:"How does Terraform normally find out that B needs A?",
   opts:["B has a name that comes after A", "B is in the same folder as A", "B stands below A in the file", "B uses an attribute of A"],
   ans:3, exp:"This is an implicit dependency. The order in the files has no meaning."},

  {cat:"Configuration", q:"When do you need <code>depends_on</code>?",
   opts:["When two resources have the same type", "When a dependency is not visible in the code", "When a resource should be created more than once", "When a variable has no default value"],
   ans:1, exp:"Example: an app needs a policy to exist before it starts, but uses no attribute of it. Use it only when a reference is not possible."},

  {cat:"Configuration", q:"How do you use an input variable with the name <code>region</code>?",
   opts:["<code>variable.region</code>", "<code>local.region</code>", "<code>var.region</code>", "<code>input.region</code>"],
   ans:2, exp:"It is declared with <code>variable \"region\" {}</code> and read with <code>var.region</code>."},

  {cat:"Configuration", q:"Which value wins if a variable is set in <code>terraform.tfvars</code> and with <code>-var</code> on the command line?",
   opts:["The value from the command line", "The default value of the variable", "None, Terraform stops with an error", "The value from <code>terraform.tfvars</code>"],
   ans:0, exp:"From weak to strong: default, environment, <code>terraform.tfvars</code>, <code>*.auto.tfvars</code>, and then <code>-var</code> and <code>-var-file</code>."},

  {cat:"Configuration", q:"Which environment variable sets the Terraform variable <code>region</code>?",
   opts:["<code>TF_region</code>", "<code>TF_VAR_region</code>", "<code>TERRAFORM_REGION</code>", "<code>VAR_TF_region</code>"],
   ans:1, exp:"The prefix is <code>TF_VAR_</code>. It is weaker than the values in <code>terraform.tfvars</code>."},

  {cat:"Configuration", q:"Which files with variable values are loaded automatically?",
   opts:["Only the files given with <code>-var-file</code>", "All of the files that end with <code>.tfvars</code>", "<code>terraform.tfvars</code> and <code>*.auto.tfvars</code>", "Only <code>variables.tf</code> and <code>outputs.tf</code>"],
   ans:2, exp:"A file such as <code>prod.tfvars</code> is not loaded by itself. Give it with <code>-var-file=prod.tfvars</code>."},

  {cat:"Configuration", q:"A variable has no default and no value was given. What does an interactive <code>terraform plan</code> do?",
   opts:["It leaves the resource out", "It uses an empty text", "It takes the last value", "It asks you for the value"],
   ans:3, exp:"In a pipeline with <code>-input=false</code>, it stops with an error instead."},

  {cat:"Configuration", q:"What does <code>sensitive = true</code> on a variable do?",
   opts:["It keeps the value out of the state file", "It hides the value in the output of the CLI", "It encrypts the value in the state file", "It allows only administrators to read the code"],
   ans:1, exp:"The value is still in the state in plain text. To keep it out, use ephemeral values and write-only arguments."},

  {cat:"Configuration", q:"What are local values for?",
   opts:["Showing a value after the apply is done", "Asking the user for a value at the start", "Giving a name to an expression used often", "Storing the state on the local computer"],
   ans:2, exp:"They are declared in a <code>locals</code> block and read with <code>local.name</code>. They cannot be set from outside."},

  {cat:"Configuration", q:"What is an output for?",
   opts:["Sending the state to another computer", "Asking the user for a value before the plan is made", "Writing the log of a provider into a file", "Showing a value, and passing it to other modules"],
   ans:3, exp:"A parent module reads it with <code>module.name.output</code>. On the command line, use <code>terraform output</code>."},

  {cat:"Configuration", q:"How do you read one output as plain text in a script?",
   opts:["<code>terraform console name</code>", "<code>terraform output -raw name</code>", "<code>terraform state pull name</code>", "<code>terraform show -text name</code>"],
   ans:1, exp:"<code>-raw</code> prints the text without quotes. <code>-json</code> prints all outputs as JSON."},

  {cat:"Configuration", q:"An output uses a sensitive variable. What does Terraform demand?",
   opts:["The output must be marked as sensitive too", "The output must be deleted from the code", "The output must be stored in another file", "The output must have a default value"],
   ans:0, exp:"Otherwise, the plan stops with an error. This keeps you from printing a secret by accident."},

  {cat:"Configuration", q:"What is the difference between <code>list(string)</code> and <code>set(string)</code>?",
   opts:["A list can be used only with <code>for_each</code>", "A set can hold values of several types", "A list has no order and no duplicates", "A set has no order and no duplicates"],
   ans:3, exp:"You can use an index with a list, such as <code>var.names[0]</code>, but not with a set."},

  {cat:"Configuration", q:"Which type describes a server with a name, a size and a flag, each of its own type?",
   opts:["<code>object({...})</code>", "<code>list(string)</code>", "<code>map(number)</code>", "<code>set(bool)</code>"],
   ans:0, exp:"In an object, each attribute has its own type. In a map, all values have the same type."},

  {cat:"Configuration", q:"How do you make an attribute of an object variable optional with a default?",
   opts:["<code>number = 80</code>", "<code>optional(number, 80)</code>", "<code>default(number, 80)</code>", "<code>nullable(number, 80)</code>"],
   ans:1, exp:"The second value is used when the caller leaves the attribute out."},

  {cat:"Configuration", q:"What does <code>count = 3</code> do in a resource?",
   opts:["It creates the resource in three Regions", "It creates three copies, with the indexes 1 to 3", "It creates three copies, with the indexes 0 to 2", "It tries three times to create the resource"],
   ans:2, exp:"Use <code>count.index</code> in the block, and <code>aws_instance.web[0]</code> to refer to the first one."},

  {cat:"Configuration", q:"You have three servers with <code>count</code> from a list and remove the first name. What can happen?",
   opts:["Only the first server is destroyed, as expected", "All of the three servers are renamed in the console", "Nothing, as a list cannot get any shorter", "The others move, so servers are changed or replaced"],
   ans:3, exp:"With <code>count</code>, the index is the identity. With <code>for_each</code>, each copy has a key, and only the removed one is destroyed."},

  {cat:"Configuration", q:"Which values does <code>for_each</code> accept?",
   opts:["Any kind of expression", "Only a single number", "A map or a set of strings", "A list of numbers"],
   ans:2, exp:"Turn a list into a set with <code>toset()</code>. In the block, use <code>each.key</code> and <code>each.value</code>."},

  {cat:"Configuration", q:"Can a resource use <code>count</code> and <code>for_each</code> at the same time?",
   opts:["No, only one of them", "Yes, but only for modules", "Yes, <code>count</code> runs first", "No, both are deprecated"],
   ans:0, exp:"Terraform reports an error. For combinations, build one map with an expression, for example with <code>setproduct</code>."},

  {cat:"Configuration", q:"How do you create a resource only when a variable is true?",
   opts:["<code>depends_on = var.enabled</code>", "<code>if var.enabled { ... }</code>", "<code>count = var.enabled ? 1 : 0</code>", "<code>enabled = var.enabled</code>"],
   ans:2, exp:"With 0 copies, nothing is created. Refer to it with <code>one(aws_x.y[*].id)</code>, as it may not exist."},

  {cat:"Configuration", q:"What does <code>[for s in var.names : upper(s)]</code> return?",
   opts:["A list with all names in capitals", "A map from each name to its length", "The first name of the list in capitals", "The number of names in the list"],
   ans:0, exp:"Square brackets give a list. With curly brackets and <code>=&gt;</code>, you get a map."},

  {cat:"Configuration", q:"What does <code>aws_instance.web[*].id</code> return?",
   opts:["A list with the IDs of all copies", "The number of copies, given as a text", "The ID of the first copy only", "A map with names and IDs"],
   ans:0, exp:"This is a splat expression, a short form of a <code>for</code> expression over a list. For <code>for_each</code> resources, use <code>values(...)</code> first."},

  {cat:"Configuration", q:"What is a <code>dynamic</code> block for?",
   opts:["Loading a provider only when it is needed", "Changing a resource while the plan is running", "Creating several resources from one single block", "Creating repeated blocks inside a resource"],
   ans:3, exp:"Example: one <code>ingress</code> block for each entry of a list of ports. Use it rarely, as it makes code harder to read."},

  {cat:"Configuration", q:"What does <code>lookup(var.sizes, \"prod\", \"t3.micro\")</code> return if there is no key <code>prod</code>?",
   opts:["An error", "<code>t3.micro</code>", "<code>prod</code>", "<code>null</code>"],
   ans:1, exp:"The third argument is the default value."},

  {cat:"Configuration", q:"What does <code>merge(local.tags, { Env = \"prod\" })</code> do if both maps have <code>Env</code>?",
   opts:["The value of the last map wins", "Terraform stops with an error", "Both values are kept in a list", "The value of the first map wins"],
   ans:0, exp:"A common use is to add special tags to common ones."},

  {cat:"Configuration", q:"What does <code>file(\"init.sh\")</code> return?",
   opts:["The size of the file in bytes", "The content of the file as text", "The result of running the script", "The path of the file on the server"],
   ans:1, exp:"<code>templatefile(\"init.tftpl\", {...})</code> does the same, but also fills in variables."},

  {cat:"Configuration", q:"Can you write your own function in the Terraform language itself?",
   opts:["No, Terraform has no functions at all", "Yes, but only in the root module", "Yes, with a <code>function</code> block in a file", "No, but providers can bring functions"],
   ans:3, exp:"There are many built-in functions. Since version 1.8, providers can add more, called as <code>provider::name::function()</code>."},

  {cat:"Configuration", q:"How do you reject a wrong value of a variable with your own message?",
   opts:["With a <code>validation</code> block in the variable", "With a <code>lifecycle</code> block in the provider", "With a comment above the variable", "With a <code>backend</code> block in the module"],
   ans:0, exp:"It has a <code>condition</code> and an <code>error_message</code>. The check runs before anything is created."},

  {cat:"Configuration", q:"What is a <code>precondition</code> in a <code>lifecycle</code> block?",
   opts:["A pause before the resource is created", "A list of the resources that are created before", "A check before the resource is created or changed", "A check after the resource was destroyed"],
   ans:2, exp:"If the condition is false, Terraform stops with your message. A <code>postcondition</code> checks the result afterwards."},

  {cat:"Configuration", q:"What makes a <code>check</code> block different from a <code>postcondition</code>?",
   opts:["A check can only test variables", "A failed check destroys the resource", "A failed check is only a warning", "A check runs before the validation"],
   ans:2, exp:"A <code>check</code> block tests, for example, whether a website answers. The apply still finishes."},

  {cat:"Configuration", q:"Which setting keeps a database from being destroyed by accident?",
   opts:["<code>ignore_changes = all</code>", "<code>prevent_destroy = true</code>", "<code>depends_on = [database]</code>", "<code>create_before_destroy = true</code>"],
   ans:1, exp:"Any plan that would destroy the resource fails with an error. It does not help if somebody removes the complete block."},

  {cat:"Configuration", q:"What does <code>create_before_destroy = true</code> do?",
   opts:["The old resource goes before the new one is made", "Two copies of the resource are always running", "The new resource is made before the old one goes", "The resource is made before all of the others"],
   ans:2, exp:"This avoids a gap when a resource must be replaced. Names that must be unique can then be a problem."},

  {cat:"Configuration", q:"An autoscaler changes the size of a group, and each plan wants to change it back. What do you set?",
   opts:["<code>sensitive = [desired_capacity]</code>", "<code>prevent_destroy = [desired_capacity]</code>", "<code>depends_on = [desired_capacity]</code>", "<code>ignore_changes = [desired_capacity]</code>"],
   ans:3, exp:"Terraform sets the value at the creation and then leaves it alone. It stands in the <code>lifecycle</code> block."},

  {cat:"Configuration", q:"What does <code>replace_triggered_by</code> do?",
   opts:["It replaces a resource when another one changes", "It stops the replacement of a resource", "It replaces a provider with a newer version", "It replaces a resource at a certain time each day"],
   ans:0, exp:"Example: create a service again when its launch configuration was changed."},

  {cat:"Configuration", q:"Why are provisioners such as <code>remote-exec</code> a last resort?",
   opts:["Terraform supports them only on Windows servers", "Terraform needs a license for them", "Terraform runs them on each plan", "Terraform cannot plan or track what they do"],
   ans:3, exp:"Better are images made in advance, user data scripts, or a configuration tool."},

  {cat:"Configuration", q:"Which provisioner runs a command on the computer where Terraform runs?",
   opts:["<code>console</code>", "<code>local-exec</code>", "<code>file</code>", "<code>remote-exec</code>"],
   ans:1, exp:"<code>remote-exec</code> runs commands on the new resource, over SSH or WinRM. <code>file</code> copies files to it."},

  {cat:"Configuration", q:"What is an ephemeral value in Terraform?",
   opts:["A value that is deleted from the state after 24 hours", "A value that only exists in the provider", "A value that is never stored in state or plan", "A value that changes with each new plan"],
   ans:2, exp:"Since version 1.10, variables, outputs of child modules and special <code>ephemeral</code> blocks can be ephemeral. This suits tokens and passwords."},

  {cat:"Configuration", q:"What is a write-only argument, such as <code>password_wo</code>?",
   opts:["It is stored in the state, but not sent", "It can be written only one single time", "It can be read by all of the modules", "It is sent to the provider, but not stored"],
   ans:3, exp:"Since version 1.11, a resource can take a secret without keeping it in the state. A version argument tells Terraform when the secret has changed."},

  {cat:"Configuration", q:"You read a password with a normal <code>data</code> source from a secrets store. Is it kept out of the state?",
   opts:["No, results of data sources are in the state", "Yes, data sources are never in the state", "Yes, if the store itself is encrypted", "No, unless the password is very long"],
   ans:0, exp:"Use an <code>ephemeral</code> block instead, if the provider offers one."},

  {cat:"Configuration", q:"How does Vault help with credentials for Terraform?",
   opts:["It writes long-lived ones into the code", "It creates short-lived ones when needed", "It stores the plan files in its database", "It removes the need for any credentials"],
   ans:1, exp:"Dynamic credentials are valid only for a short time, so a leak does less harm."},

  {cat:"Configuration", q:"What does the <code>moved</code> block do?",
   opts:["It moves the state to another backend at the next init", "It copies a resource from one account to another", "It tells Terraform that a resource has a new address", "It moves a resource to another Region in the cloud"],
   ans:2, exp:"With it, a renamed resource is not destroyed and created again. All users of a module get the change with the next apply."},

  {cat:"Configuration", q:"What does a <code>removed</code> block with <code>destroy = false</code> do?",
   opts:["Terraform destroys the resource and forgets it", "Terraform removes the block from the file", "Terraform keeps the resource, but hides it", "Terraform forgets the resource, but it stays"],
   ans:3, exp:"It is the planned way of <code>terraform state rm</code>, and it can be reviewed in a pull request."},

  {cat:"Configuration", q:"What is <code>terraform_data</code> used for?",
   opts:["For running actions or keeping values without a cloud resource", "For storing the credentials of the providers in a safe way", "For keeping a backup of the data in all of the databases", "For reading the outputs of another state in the same account"],
   ans:0, exp:"It is built in and replaces <code>null_resource</code>. With <code>triggers_replace</code> you say when it should run again."},

  {cat:"Configuration", q:"What does the conditional expression <code>var.env == \"prod\" ? 3 : 1</code> give for <code>env = \"test\"</code>?",
   opts:["3", "1", "<code>null</code>", "<code>false</code>"],
   ans:1, exp:"The value after the question mark is used when the condition is true, the one after the colon when it is false."},

  {cat:"Configuration", q:"Which expression handles a value that may not exist and would lead to an error?",
   opts:["<code>tostring(var.settings.port)</code>", "<code>length(var.settings.port)</code>", "<code>coalesce(var.settings.port)</code>", "<code>try(var.settings.port, 80)</code>"],
   ans:3, exp:"<code>try</code> returns the first argument that works without an error. <code>can</code> returns true or false instead."},

  {cat:"Configuration", q:"What does setting an argument to <code>null</code> mean?",
   opts:["The argument gets an empty text as its value", "The resource is not created at all", "As if the argument was not written at all", "The argument gets the number zero"],
   ans:2, exp:"The provider then uses its default. This is useful for optional arguments in modules."},

  {cat:"Configuration", q:"How do you write a text over several lines in Terraform?",
   opts:["With three quotes, as in Python", "With a heredoc such as <code>&lt;&lt;-EOT</code>", "With a backslash at each line end", "With a <code>text</code> block in the file"],
   ans:1, exp:"<code>&lt;&lt;-EOT</code> removes the indentation. For JSON, <code>jsonencode()</code> is better than text by hand."},

  {cat:"Configuration", q:"Why is <code>jsonencode({...})</code> better than JSON written as text for a policy?",
   opts:["It makes the policy shorter than the limit of AWS", "It encrypts the policy before it is sent", "It checks whether the rights are too broad", "It always gives valid JSON and allows expressions"],
   ans:3, exp:"Missing commas and wrong quotes cannot happen. For AWS policies, there is also the data source <code>aws_iam_policy_document</code>."},

  {cat:"Configuration", q:"How do you write a comment over several lines?",
   opts:["<code>&lt;!-- ... --&gt;</code>", "<code>{# ... #}</code>", "<code>/* ... */</code>", "<code>\"\"\" ... \"\"\"</code>"],
   ans:2, exp:"For a single line, <code>#</code> is the usual style. <code>//</code> also works, but <code>terraform fmt</code> changes it to <code>#</code>."},

  {cat:"Modules", q:"What is a module in Terraform?",
   opts:["A folder with <code>.tf</code> files that belong together", "A plugin that is written in Go", "A copy of the state for one team", "A single file that must have the name <code>module.tf</code>"],
   ans:0, exp:"The folder in which you run Terraform is the root module. It can call others, which are then child modules."},

  {cat:"Modules", q:"Which argument is always needed in a <code>module</code> block?",
   opts:["<code>source</code>", "<code>count</code>", "<code>version</code>", "<code>providers</code>"],
   ans:0, exp:"The source says where the module is: a local path, a registry, a Git address and more."},

  {cat:"Modules", q:"How do you use a module from the folder <code>modules/vpc</code> next to your code?",
   opts:["<code>source = \"local:vpc\"</code>", "<code>source = \"./modules/vpc\"</code>", "<code>source = module.vpc</code>", "<code>source = \"modules/vpc\"</code>"],
   ans:1, exp:"A local path must start with <code>./</code> or <code>../</code>. Without it, Terraform thinks of a registry address."},

  {cat:"Modules", q:"What is the format of a source in the public registry?",
   opts:["<code>https://name/provider</code>", "<code>name@version</code>", "<code>namespace/name/provider</code>", "<code>provider/version/name</code>"],
   ans:2, exp:"Example: <code>terraform-aws-modules/vpc/aws</code>. For a private registry, the host name stands in front."},

  {cat:"Modules", q:"For which sources can you use the <code>version</code> argument?",
   opts:["For all of the modules in any place", "Only for modules in a local folder", "Only for modules in a Git repository", "Only for modules from a registry"],
   ans:3, exp:"For Git, put the version into the address with <code>?ref=v1.2.0</code>. Local modules have no version."},

  {cat:"Modules", q:"How do you fix the version of a module that comes from Git?",
   opts:["<code>?ref=v1.2.0</code> at the end of the source", "<code>version = \"1.2.0\"</code> in the module block", "<code>lock = \"v1.2.0\"</code> in the backend block", "<code>tag = \"v1.2.0\"</code> in the provider block"],
   ans:0, exp:"<code>ref</code> can be a tag, a branch or a commit. A tag or a commit is better, as branches move."},

  {cat:"Modules", q:"Why should you fix the version of a registry module?",
   opts:["The registry allows only one download", "New versions could change your infrastructure", "Old versions are deleted from the registry", "Terraform cannot read modules without it"],
   ans:1, exp:"Without a constraint, <code>init</code> takes the newest version in a new folder. The lock file covers providers only, not modules."},

  {cat:"Modules", q:"Can a child module read the variables of the root module directly?",
   opts:["No, they must be passed as arguments", "Yes, all of the variables are global", "No, unless the state is shared", "Yes, if they have the same name"],
   ans:0, exp:"Each module has its own scope. This makes modules independent and easy to use again."},

  {cat:"Modules", q:"How does the root module get the subnet ID that a child module has created?",
   opts:["<code>data.network.subnet_id</code>, without an output", "<code>var.network.subnet_id</code>, if there is a variable", "<code>module.network.subnet_id</code>, if there is an output", "<code>module.network.aws_subnet.main.id</code>, without an output"],
   ans:2, exp:"Resources in a module are not visible from outside. Only outputs are."},

  {cat:"Modules", q:"You add a new <code>module</code> block and run a plan. What does Terraform say?",
   opts:["The module needs a state of its own", "The module is not installed, run <code>init</code>", "The module must be added to the lock file", "The module is loaded, and the plan goes on"],
   ans:1, exp:"<code>terraform init</code> or <code>terraform get</code> downloads modules. This is also true for local ones."},

  {cat:"Modules", q:"How do you create the same module for three environments in one configuration?",
   opts:["<code>for_each</code> in the <code>module</code> block", "An alias in the <code>module</code> block", "Three <code>source</code> lines in one block", "A <code>dynamic</code> block around the module"],
   ans:0, exp:"<code>count</code> and <code>for_each</code> work for modules too. Refer to one copy with <code>module.app[\"dev\"]</code>."},

  {cat:"Modules", q:"Which files does a standard module normally have?",
   opts:["<code>input.json</code>, <code>output.json</code>, <code>run.sh</code>", "<code>module.tf</code>, <code>state.tf</code>, <code>lock.tf</code>", "<code>main.tf</code>, <code>variables.tf</code>, <code>outputs.tf</code>", "<code>plan.tf</code>, <code>apply.tf</code>, <code>destroy.tf</code>"],
   ans:2, exp:"The names are a convention, not a rule. A README and an <code>examples</code> folder are also common."},

  {cat:"Modules", q:"What is a good reason to write a module?",
   opts:["One single resource should get a new name", "The state file should become a bit smaller", "The provider has no documentation", "The same group of resources is needed often"],
   ans:3, exp:"A module should hide details and set good defaults. A thin wrapper around a single resource rarely helps."},

  {cat:"Modules", q:"Where should <code>provider</code> blocks be written when you use modules?",
   opts:["In the registry", "In the root module", "In the lock file", "In each child module"],
   ans:1, exp:"Child modules only say which providers they need. A module with its own <code>provider</code> block cannot be used with <code>count</code> or <code>for_each</code>."},

  {cat:"Modules", q:"Where can a company share modules only within its own teams?",
   opts:["In the state file of the first project", "In the lock file of each repository", "In the private registry of HCP Terraform", "In the public registry with a secret name"],
   ans:2, exp:"The private registry shows versions and documentation. A private Git repository works too, but without version constraints."},

  {cat:"Modules", q:"How are module versions in a registry created?",
   opts:["From Git tags such as <code>v1.2.0</code>", "From the number of files in it", "From the version of Terraform", "From the date of the last change"],
   ans:0, exp:"The registry follows semantic versioning: a new first number means that something may break."},

  {cat:"Modules", q:"A module update renames a resource inside it. How do its authors keep users from losing the resource?",
   opts:["With a new name for the module", "With a longer version number", "With <code>prevent_destroy</code> in the root", "With a <code>moved</code> block in the module"],
   ans:3, exp:"All users then get the new address in their state, without a destroy."},

  {cat:"Modules", q:"What does \"composition\" of modules mean?",
   opts:["One large module contains all of the resources", "The root connects small modules through their outputs", "Each module calls the next one, many levels deep", "All modules share the same variables file"],
   ans:1, exp:"A flat structure is easier to read and change than many levels of nested modules."},

  {cat:"Modules", q:"A child module needs a value that has no default. What happens if you do not pass it?",
   opts:["Terraform asks for the value of the child module", "Terraform takes the value from the environment", "Terraform reports a missing required argument", "Terraform leaves out the complete module"],
   ans:2, exp:"Questions and <code>TF_VAR_</code> variables work only for the root module."},

  {cat:"Modules", q:"How do you give a module only the information that it needs from a VPC?",
   opts:["Pass the credentials of the VPC", "Pass the name of the root module", "Pass the complete state file", "Pass the IDs as variables"],
   ans:3, exp:"This keeps the module simple, and it can also be used with networks that Terraform did not create."},

  {cat:"Modules", q:"You want to use only a folder inside a Git repository as a module. How do you write the source?",
   opts:["With <code>#</code> before the folder, as in <code>repo.git#vpc</code>", "With <code>:</code> before the folder, as in <code>repo.git:vpc</code>", "With <code>@</code> before the folder, as in <code>repo.git@vpc</code>", "With <code>//</code> before the folder, as in <code>repo.git//vpc</code>"],
   ans:3, exp:"Example: <code>git::https://example.com/infra.git//modules/vpc?ref=v1.0.0</code>."},

  {cat:"Modules", q:"What does a verified badge on a module in the public registry tell you?",
   opts:["It costs nothing to run its resources", "A HashiCorp partner maintains it", "It works with each cloud provider", "It has no bugs or security problems"],
   ans:1, exp:"It is a hint of quality, but no guarantee. Read the code and the plan before you use it."},

  {cat:"State management", q:"Where does Terraform keep the state if you do not configure a backend?",
   opts:["In <code>terraform.tfstate</code> in the working folder", "In the home folder of the current user", "In a hidden bucket of the cloud provider", "In the public Terraform Registry"],
   ans:0, exp:"This is the <code>local</code> backend. It is fine for learning, but not for a team."},

  {cat:"State management", q:"Why does a team use a remote backend?",
   opts:["To let each person have a separate state", "To share one state and lock it during changes", "To avoid writing any configuration files", "To make the resources in the cloud run faster"],
   ans:1, exp:"It also keeps the state off laptops, and allows encryption, versions and access rules."},

  {cat:"State management", q:"What does state locking prevent?",
   opts:["Two providers that have the same version", "Two resources with the same tags", "Two people who read the same code", "Two applies that change the state at once"],
   ans:3, exp:"Without a lock, the second write could overwrite the first and break the state."},

  {cat:"State management", q:"How do you turn on locking for the S3 backend in current versions of Terraform?",
   opts:["<code>encrypt = true</code>", "<code>use_lockfile = true</code>", "<code>versioning = true</code>", "<code>acl = \"locked\"</code>"],
   ans:1, exp:"The lock is a small file next to the state in the bucket. Locking with a DynamoDB table (<code>dynamodb_table</code>) is deprecated."},

  {cat:"State management", q:"A crashed run left the state locked. What do you do, after checking that nobody is working?",
   opts:["<code>terraform force-unlock LOCK_ID</code>", "<code>terraform apply -lock=true</code>", "<code>terraform init -unlock</code>", "<code>terraform state rm lock</code>"],
   ans:0, exp:"The lock ID stands in the error message. Unlocking while a colleague is applying can damage the state."},

  {cat:"State management", q:"Can you use variables such as <code>var.bucket</code> in a <code>backend</code> block?",
   opts:["No, only fixed values are allowed", "Yes, but only with a default value", "No, but resources can be used there", "Yes, all variables are allowed"],
   ans:0, exp:"The backend is set up before variables are read. Use a partial configuration with <code>-backend-config</code> for values that differ."},

  {cat:"State management", q:"What is a partial backend configuration?",
   opts:["Some team members can see only half of the state", "Some resources are kept in another state file", "Some values are given only at <code>terraform init</code>", "Some modules have a backend of their own"],
   ans:2, exp:"Example: <code>terraform init -backend-config=prod.hcl</code>. This keeps values per environment, or secrets, out of the code."},

  {cat:"State management", q:"You change the backend from local to S3. How do you take the existing state along?",
   opts:["<code>terraform init -migrate-state</code>", "<code>terraform apply -migrate-state</code>", "<code>terraform state mv local s3</code>", "<code>terraform import s3</code>"],
   ans:0, exp:"Terraform sees the new backend and offers to copy the state. Make a backup first."},

  {cat:"State management", q:"How can one configuration read the outputs of another one?",
   opts:["With a second <code>backend</code> block in the same file", "With the data source <code>terraform_remote_state</code>", "With the command <code>terraform output --all</code>", "With a <code>module</code> block and the path of its state"],
   ans:1, exp:"It needs access to the complete state of the other project. Often it is better to publish only the values needed, for example in a parameter store."},

  {cat:"State management", q:"What is drift?",
   opts:["The state file is larger than the code", "Real resources differ from the state and the code", "The provider version is much older than Terraform itself", "The plan takes longer than on the day before"],
   ans:1, exp:"It often comes from changes by hand. <code>terraform plan</code> shows it, as it first reads the real resources."},

  {cat:"State management", q:"Somebody changed a tag by hand, and the change is wrong. How do you fix it?",
   opts:["Run <code>terraform fmt</code> and then <code>validate</code>", "Edit the tag in the state file with an editor", "Run <code>terraform apply</code> with the unchanged code", "Delete the state file and run an import"],
   ans:2, exp:"Terraform sets the resource back to what the code says."},

  {cat:"State management", q:"Somebody changed a setting by hand, and it should stay. What do you do?",
   opts:["Run <code>terraform destroy</code> first", "Delete the resource from the state", "Put the new value into the code", "Ignore it, as Terraform keeps it"],
   ans:2, exp:"After that, the plan is empty again. With <code>-refresh-only</code> you can also update the state."},

  {cat:"State management", q:"What replaced the command <code>terraform refresh</code>?",
   opts:["<code>terraform plan -out=refresh</code>", "<code>terraform state push</code>", "<code>terraform init -upgrade</code>", "<code>terraform apply -refresh-only</code>"],
   ans:3, exp:"The old command changed the state without asking. The new way shows the changes and asks first."},

  {cat:"State management", q:"What happens to a resource after <code>terraform state rm</code>?",
   opts:["It still exists, but Terraform forgets it", "It is only hidden from the plan", "It is destroyed at once in the cloud", "It is destroyed in the cloud with the next apply"],
   ans:0, exp:"If its block is still in the code, the next plan wants to create it again."},

  {cat:"State management", q:"You renamed a resource in the code. How do you avoid a replacement?",
   opts:["A longer name, or <code>terraform fmt</code>", "A new provider alias, or <code>terraform init</code>", "A second apply, or <code>terraform validate</code>", "A <code>moved</code> block, or <code>terraform state mv</code>"],
   ans:3, exp:"Terraform would see a removed and a new resource. The <code>moved</code> block is better for teams, since it is reviewed and works for all."},

  {cat:"State management", q:"Why should you never edit the state file by hand?",
   opts:["The provider checks who has written the file", "One mistake can break the link to real resources", "The file can be opened only with a license", "The file is read again only once in a year"],
   ans:1, exp:"Use the <code>terraform state</code> commands. They check the format and make a backup."},

  {cat:"State management", q:"What are workspaces in the Terraform CLI?",
   opts:["Several copies of the provider plugin", "Several states for the same configuration", "Several accounts for one user", "Several folders that have different code"],
   ans:1, exp:"<code>terraform workspace new test</code> starts an empty state. The code can read the name with <code>terraform.workspace</code>."},

  {cat:"State management", q:"Which workspace exists from the start and cannot be deleted?",
   opts:["<code>root</code>", "<code>main</code>", "<code>prod</code>", "<code>default</code>"],
   ans:3, exp:"Before you create others, all of your work is in <code>default</code>."},

  {cat:"State management", q:"Why are CLI workspaces often not enough to separate production from test?",
   opts:["They cannot have different variable values", "They can be used only by one single person", "They share the backend and its access rights", "They delete each other's resources daily"],
   ans:2, exp:"It is also easy to apply in the wrong workspace. Separate folders or backends with separate credentials are safer."},

  {cat:"State management", q:"Why do teams split a large configuration into several states?",
   opts:["A mistake then affects fewer resources", "The provider then needs no credentials", "The code then has no variables at all", "The state then needs no backups"],
   ans:0, exp:"Plans also become faster, and teams can work at the same time. A common cut is network, data and apps."},

  {cat:"State management", q:"Which feature of the S3 bucket saves you when a state was damaged?",
   opts:["Requester pays", "Static website hosting", "Transfer acceleration", "Versioning"],
   ans:3, exp:"You can go back to an older version of the file. Turn on encryption and block public access too."},

  {cat:"State management", q:"What does <code>terraform state pull</code> do?",
   opts:["It moves resources from another state", "It prints the current state from the backend", "It fetches the code from Git", "It downloads the newest provider versions"],
   ans:1, exp:"It helps to look at a remote state or to make a copy. <code>state push</code> writes one back, and should be used with great care."},

  {cat:"State management", q:"Can you encrypt state by setting <code>sensitive = true</code> on all variables?",
   opts:["No, that only hides values on the screen", "Yes, but only for the local backend", "Yes, the state is then encrypted with a key", "No, sensitive values make the state public"],
   ans:0, exp:"Encryption is the job of the backend, for example with KMS in S3. HCP Terraform encrypts the state too."},

  {cat:"State management", q:"What does Terraform do when the backend does not support locking?",
   opts:["It allows only one person to install Terraform", "It refuses to run until locking has been set up", "It works, but without protection from parallel runs", "It creates a lock on the computer of each user"],
   ans:2, exp:"Then you must make sure yourself that only one run happens, for example with a queue in the pipeline."},

  {cat:"Maintaining infrastructure", q:"How do you bring an existing bucket under Terraform with code that can be reviewed?",
   opts:["With a <code>backend</code> block and an init", "With a <code>data</code> block and an apply", "With an <code>import</code> block and an apply", "With a <code>moved</code> block and a destroy"],
   ans:2, exp:"The block has <code>to</code> (the address) and <code>id</code> (the real ID). The plan shows the import before it happens."},

  {cat:"Maintaining infrastructure", q:"What does the older command <code>terraform import ADDRESS ID</code> do?",
   opts:["It writes the resource into state and code", "It creates a copy of the resource in the cloud", "It imports all resources of the account", "It writes the resource into the state only"],
   ans:3, exp:"You must write the matching <code>resource</code> block yourself. Run a plan afterwards until it shows no changes."},

  {cat:"Maintaining infrastructure", q:"How can Terraform write a first version of the code for resources you import?",
   opts:["<code>terraform fmt -generate=new.tf</code>", "<code>terraform init -from-module=new.tf -generate</code>", "<code>terraform plan -generate-config-out=new.tf</code>", "<code>terraform state show -out=new.tf</code>"],
   ans:2, exp:"It works together with <code>import</code> blocks. Clean up the result, since it lists many values that you do not need."},

  {cat:"Maintaining infrastructure", q:"After an import, the plan wants to change some values. What does this mean?",
   opts:["The resource has been deleted in the meantime", "The import has failed and must be repeated", "The provider version is not supported any more", "The code does not match the real resource yet"],
   ans:3, exp:"Correct the code until the plan is empty. If you apply without looking, you change a running system."},

  {cat:"Maintaining infrastructure", q:"Which command lists all resources in the state?",
   opts:["<code>terraform providers</code>", "<code>terraform output -all</code>", "<code>terraform state list</code>", "<code>terraform show list</code>"],
   ans:2, exp:"You can add an address to filter, such as <code>terraform state list module.network</code>."},

  {cat:"Maintaining infrastructure", q:"How do you see all stored attributes of one resource?",
   opts:["<code>terraform console aws_instance.web</code>", "<code>terraform state show aws_instance.web</code>", "<code>terraform validate aws_instance.web</code>", "<code>terraform state list aws_instance.web</code>"],
   ans:1, exp:"<code>terraform show</code> without an address prints the whole state in readable form."},

  {cat:"Maintaining infrastructure", q:"How do you get the complete state in a form that a program can read?",
   opts:["<code>terraform show -json</code>", "<code>terraform output -raw</code>", "<code>terraform state list -v</code>", "<code>terraform graph -type=json</code>"],
   ans:0, exp:"The JSON format is documented and stable. Do not let programs read the state file directly."},

  {cat:"Maintaining infrastructure", q:"How do you turn on detailed logs for a Terraform run?",
   opts:["Run with <code>--log-all</code>", "Set <code>TF_DEBUG=yes</code>", "Set <code>TF_LOG=DEBUG</code>", "Run with <code>-verbose=3</code>"],
   ans:2, exp:"The levels are TRACE, DEBUG, INFO, WARN and ERROR. TRACE gives the most details."},

  {cat:"Maintaining infrastructure", q:"How do you write the logs into a file?",
   opts:["Set <code>TF_LOG_PATH</code> as well", "Use <code>terraform log &gt; file</code>", "Use <code>log = \"file\"</code> in the backend", "Set <code>TF_LOG_FILE=true</code> only"],
   ans:0, exp:"<code>TF_LOG_PATH</code> works only when <code>TF_LOG</code> is set too."},

  {cat:"Maintaining infrastructure", q:"Which variable shows only the logs of the providers?",
   opts:["<code>TF_CLI_ARGS</code>", "<code>TF_PLUGIN_ONLY</code>", "<code>TF_VAR_provider</code>", "<code>TF_LOG_PROVIDER</code>"],
   ans:3, exp:"<code>TF_LOG_CORE</code> shows only the logs of Terraform itself. This helps to find out who causes an error."},

  {cat:"Maintaining infrastructure", q:"What should you check before you share a debug log?",
   opts:["Whether it has the right colors", "Whether it was made on Linux", "Whether it is shorter than one page", "Whether it contains secrets"],
   ans:3, exp:"Requests to the cloud API are logged in detail and may contain tokens or passwords."},

  {cat:"Maintaining infrastructure", q:"An apply fails with \"error acquiring the state lock\". What does it mean first?",
   opts:["The state file was deleted by someone", "Another run may be using the state", "The configuration has a syntax error", "The credentials of the provider are wrong"],
   ans:1, exp:"Look at who holds the lock and since when. You can wait with <code>-lock-timeout=5m</code>."},

  {cat:"Maintaining infrastructure", q:"A provider returns \"403 Forbidden\" during an apply. Where is the problem most likely?",
   opts:["In the rights of the credentials used", "In the version of the module", "In the format of one of the <code>.tf</code> files", "In the name of the workspace"],
   ans:0, exp:"The code is valid, but the API does not allow the action. The debug log shows which call was rejected."},

  {cat:"Maintaining infrastructure", q:"You do not want to manage a resource with Terraform any more, but it must keep running. What is the clean way?",
   opts:["A new provider alias for this resource", "A <code>terraform destroy</code> with a target", "A <code>lifecycle</code> block with all changes ignored", "A <code>removed</code> block that does not destroy it"],
   ans:3, exp:"The resource leaves the state and goes on running. Remove its <code>resource</code> block in the same change."},

  {cat:"HCP Terraform", q:"What is HCP Terraform?",
   opts:["A graphical editor in which you draw your infrastructure", "A service that runs Terraform and keeps the state for teams", "A provider for managing servers in your own data center", "A free fork of Terraform that is made by the community"],
   ans:1, exp:"It was called Terraform Cloud before. It adds remote runs, access control, a private registry and policies."},

  {cat:"HCP Terraform", q:"Where does a plan run by default in an HCP Terraform workspace with remote execution?",
   opts:["In a container in your cloud account", "On a server of the Terraform Registry", "On machines of HCP Terraform", "On the laptop of the person who starts it"],
   ans:2, exp:"The output is streamed to your terminal. For resources in private networks, use agents that run on your side."},

  {cat:"HCP Terraform", q:"How do you connect a configuration to HCP Terraform?",
   opts:["With a <code>provider</code> block for each workspace", "With a <code>cloud</code> block in the <code>terraform</code> block", "With a <code>data</code> block for the organization", "With a <code>module</code> block from the registry"],
   ans:1, exp:"It names the organization and the workspaces. Before <code>init</code>, run <code>terraform login</code> to get a token."},

  {cat:"HCP Terraform", q:"What does <code>terraform login</code> do?",
   opts:["It creates a new workspace", "It gets and stores an API token", "It opens a session on a server", "It logs in to your AWS account"],
   ans:1, exp:"The token is stored in a file in your home folder. In pipelines, use an environment variable such as <code>TF_TOKEN_app_terraform_io</code>."},

  {cat:"HCP Terraform", q:"How do workspaces in HCP Terraform differ from CLI workspaces?",
   opts:["Each has its own variables, rights and runs", "Each needs a separate installation of Terraform", "Each is deleted when the run has ended", "Each can have only one single resource"],
   ans:0, exp:"In HCP Terraform, a workspace is like a separate working folder. CLI workspaces are only several states for one folder."},

  {cat:"HCP Terraform", q:"What are projects in HCP Terraform for?",
   opts:["Grouping workspaces and giving rights to them", "Storing several versions of one state file", "Combining two organizations into one", "Drawing the plan of the next few weeks"],
   ans:0, exp:"A team can get access to a complete project instead of to each workspace."},

  {cat:"HCP Terraform", q:"What does the VCS-driven workflow do?",
   opts:["A person uploads the code by hand", "A commit or pull request starts a run", "A run writes the state into Git", "A plan creates a new Git repository"],
   ans:1, exp:"A pull request gets a plan that is only for review. A merge starts a run that can be applied."},

  {cat:"HCP Terraform", q:"What is a speculative plan?",
   opts:["A plan that guesses future prices", "A plan without any provider", "A plan that can never be applied", "A plan that applies itself at night"],
   ans:2, exp:"It shows the effect of a change, for example in a pull request, and does not lock the workspace."},

  {cat:"HCP Terraform", q:"What can Sentinel or OPA policies do in HCP Terraform?",
   opts:["Lower the price of the resources", "Repair a damaged state file", "Write missing code for the developer", "Stop a run that breaks a company rule"],
   ans:3, exp:"Policies check the plan before the apply. Examples: no public buckets, only certain Regions, tags are needed."},

  {cat:"HCP Terraform", q:"What does the policy level \"hard mandatory\" mean?",
   opts:["The check runs only once a month", "Nobody can override a failed check", "A failed check is only written to the log", "An owner can override a failed check"],
   ans:1, exp:"\"Advisory\" only warns. \"Soft mandatory\" can be overridden by people with the right to do so."},

  {cat:"HCP Terraform", q:"How should you store cloud credentials for runs in HCP Terraform?",
   opts:["As dynamic credentials through OIDC", "As an output of the workspace", "As a comment in the pull request", "As text in the <code>main.tf</code> file"],
   ans:0, exp:"The run gets a short-lived token from the cloud provider. If you need fixed keys, store them as sensitive environment variables."},

  {cat:"HCP Terraform", q:"Several workspaces need the same variables. What do you use?",
   opts:["A variable set", "A policy set", "A run trigger", "A state version"],
   ans:0, exp:"A variable set can apply to some workspaces, to a project, or to the complete organization."},

  {cat:"HCP Terraform", q:"What do run triggers do?",
   opts:["A change of the price starts a new plan", "A new user in one team starts a run in all", "A failed plan in one workspace deletes another", "A finished apply in one workspace starts another"],
   ans:3, exp:"Example: after the network workspace has changed, the app workspace makes a new plan."},

  {cat:"HCP Terraform", q:"Which feature tells you when real resources no longer match the configuration?",
   opts:["The private registry with its versions", "The audit log of the organization", "Health assessments with drift detection", "The cost estimation of the last run"],
   ans:2, exp:"HCP Terraform checks regularly and can send a message. It is not included in every plan."},

  {cat:"HCP Terraform", q:"What happens to a sensitive variable in HCP Terraform after you save it?",
   opts:["Its value is deleted after one run", "Its value cannot be shown any more", "Its value is written into the pull request", "Its value is visible only to other teams"],
   ans:1, exp:"You can only replace it. Take care, as it can still end up in the state."},

  {cat:"HCP Terraform", q:"How do you let HCP Terraform reach a private network without opening it to the internet?",
   opts:["Give all of the servers a public IP address", "Move the state back to a local file", "Put the password of the VPN into the code", "Run an HCP Terraform agent in that network"],
   ans:3, exp:"The agent only opens connections to the outside, asks for work, and runs the plans inside your network."},
];
