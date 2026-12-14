# Release configuration

`release-overlay.yml` contains the restricted settings tested locally. Merge these keys into the intended server's existing configuration. It is not a complete server configuration and must not replace secrets, storage, mail, authentication, or hostname settings.

The local completion installation verifies debug output, Playground, configuration editing, and automatic updates are disabled. The package metadata names Amanda Sauber using the existing contact address and links to this repository. The wheel includes only the interview namespace and metadata; the pinned shared branding dependency supplies the theme.

Before a public deployment, confirm the actual publisher/operator, production contact details, and the privacy/terms notices shown by the destination server. Those deployment-specific details are not supplied by a local test installation. Do not invent a privacy policy or imply that a local configuration changed the public server.

Keep the interview's testing/unlisted status until release is authorized. Publishing, remote installation, and GitHub changes require separate user instructions. The local runner defaults to debug disabled; `--debug` is an explicit diagnostic option.
