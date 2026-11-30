# Instruccions per a Claude

@AGENTS.md

`AGENTS.md` és la font única d'instruccions, compartida amb Codex, i diu què cal llegir en començar. Aquest fitxer només hi afegeix el que és propi de Claude Code; en cas de conflicte, prevalen la petició vigent del professor i `AGENTS.md`. No hi dupliquis regles.

- Treballes amb Claude Code (app d'escriptori, Windows) directament al repositori principal, a `C:\Users\acid8\Documents\ClaudeGPT\Apunts 2n BAT`. Comprova la carpeta abans d'actuar i fes servir rutes relatives en scripts i documents.
- Les comandes de les guies són de PowerShell 5.1: executa-les amb l'eina PowerShell, no amb Bash. L'entorn `.venv` i les particularitats de PowerShell (UTF-8 amb BOM als `.ps1`, sortida de Zensical per stderr) són a «Entorn local» de `GUIA_MANTENIMENT.md`.
- Per a la revisió local, inicia el servidor amb la configuració `zensical` de `.claude/launch.json` (port `8000`) i revisa-hi les pàgines amb el navegador integrat.
- Desa en UTF-8 i comprova els accents després de desar.
- La memòria de Claude i els projectes de claude.ai no substitueixen `ESTAT_PROJECTE.md`.
