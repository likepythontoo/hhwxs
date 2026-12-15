# Architecture rules
- Alumni content uses the existing Cloud tables and row-level policies; public queries explicitly select approved content to keep pending submissions private.
- Gathering signups enforce capacity and event time on the database under an event-row lock, because client-only checks race.
- Public activity rankings expose only aggregate scores, never signup contact details.- Public alumni directory reads use the privacy-filtered members_public view; the members table is readable only by its owner and managers.

- About-page editorial paragraphs and public department duties use site_settings; operational departments remain separate so editorial changes do not rewrite recruitment membership.
- Reader sharing uses shareJournal to fall back from native sharing to clipboard and manual copy, while respecting user cancellation.
