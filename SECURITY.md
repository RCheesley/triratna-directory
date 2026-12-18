# Security policy

The Triratna Directory holds personal information about members of the Triratna Buddhist Order, including names, photos, contact details and where people live. Membership of the Order is itself sensitive, as it reveals religious belief. Please help us keep this information safe by reporting any security problem privately.

## Supported versions

Only the live site at [triratna.directory](https://triratna.directory), the app that wraps it, and the latest code on the `main` branch are supported. Older versions are not maintained, so please check that a problem still exists on `main` before reporting it.

## Reporting a vulnerability

**Please don't report security problems in public issues, pull requests, discussions or anywhere else in public.**

Report them privately through GitHub instead:

1. Go to the [Security tab](https://github.com/mark-wade/triratna-directory/security) of this repository.
2. Select **Report a vulnerability**.
3. Fill in the form.

Only the maintainers can see the report, and you can discuss it with them in private there.

If the **Report a vulnerability** button isn't there, open an issue asking the maintainer for a private way to get in touch. Please don't include any details of the problem in the issue.

### What to include

- What the problem is and what someone could do with it
- The steps to reproduce it, or a proof of concept
- Which part is affected (the website, an API endpoint, the sign-in, the app, a dependency)
- Anything you know about how to fix it

## What to expect

This is a small project maintained by volunteers, so please be patient. We aim to:

- acknowledge your report within 7 days
- tell you whether we've been able to confirm it, and what we plan to do, within 30 days
- keep you updated until it is fixed

Once it is fixed, we will publish a security advisory and credit you, unless you'd rather not be named.

## Scope

In scope:

- the code in this repository, including the website and the AWS Lambda functions in `src/lambdas`
- the live site at triratna.directory and its API

Out of scope, so please report these to their owners:

- the Order's single sign-on service and the Order Office systems
- Google Maps, AWS, GitHub and other third-party services
- problems that need a device that is already compromised, or physical access to someone's device

## Testing responsibly

The live site holds real people's personal data, so when looking for problems please:

- use only your own account, and only if you are entitled to one
- don't view, download, keep or share other members' personal data beyond the minimum needed to show the problem, and delete anything you do get hold of once you've reported it
- don't change or delete anyone's data, including your own contact details beyond what is needed to test
- don't run automated scanners, load tests or denial-of-service attacks against the live site
- don't try social engineering or phishing against members or maintainers

If you act in good faith and follow this policy, we will treat your research as authorised, won't take legal action against you, and will work with you to understand and fix the problem.
