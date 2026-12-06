# Seernes pladehylde

Preview: /community/studio/ and /community/studio/?view=tv. Empty production feed by design. TV preview skips the initial inventory and displays newly added approvals for eight seconds. It is not attached to OBS or StreamElements; the working event queue must control admission before integration into the live TV widget.

The public feed accepts only approved, consented images copied to this site's media directory. Never populate it from raw Discord attachments. For an isolated fixture use approved.json schema 1 with items containing id, approved:true, approvedAt (ISO), title, caption, credit, alt and image (/community/studio/media/<file>.webp). Use an owned test photo. Keep IDs stable. Remove both the row and its corresponding public media on withdrawal.

Native Discord uploads remain on Discord initially. Setup still required: a private moderator queue, authenticated ingestion worker and media storage, explicit permission per destination, moderation of image and caption (including text inside images), verified OBS event preemption and Facebook publication/dedup within Metricool quota. This preview does not implement these steps. No demo submissions or automatic Facebook writes.
