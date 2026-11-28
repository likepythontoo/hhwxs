# Architecture rules
- Alumni content uses the existing Cloud tables and row-level policies; public queries explicitly select approved content to keep pending submissions private.
- Gathering signups enforce capacity and event time on the database under an event-row lock, because client-only checks race.
- Public activity rankings expose only aggregate scores, never signup contact details.- Public alumni directory reads use the privacy-filtered members_public view; the members table is readable only by its owner and managers.
