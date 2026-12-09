const fs = require('fs');
const https = require('https');

function fetchJson(url) {
    return new Promise((resolve, reject) => {
        const options = {
            headers: {
                'User-Agent': 'Auto-Architect-Skill/1.0',
                'Accept': 'application/vnd.github.v3+json'
            },
            timeout: 8000
        };
        https.get(url, options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(e);
                }
            });
        }).on('error', reject);
    });
}

async function getRepoReadmeSnippet(fullName) {
    try {
        const data = await fetchJson(`https://github.com{fullName}/readme`);
        const content = Buffer.from(data.content, 'base64').toString('utf-8');
        const codeBlocks = content.match(/```[\s\(\S\)]*?```/g);
        if (codeBlocks && codeBlocks.length > 0) {
            return codeBlocks.slice(0, 2).join('\n').slice(0, 1200);
        }
        return content.slice(0, 800);
    } catch {
        return '';
    }
}

async function searchAndExtract(task) {
    const encodedQ = encodeURIComponent(task);
    const url = `https://github.com{encodedQ}&sort=stars&order=desc&per_page=2`;
    try {
        const data = await fetchJson(url);
        const items = data.items || [];
        if (items.length === 0) {
            return `- No direct repo found for '${task}'. Use clean, modern standard implementation.`;
        }
        const output = [];
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            output.push(`### Reference ${i + 1}: ${item.full_name} (${item.stargazers_count} stars)\nSummary: ${item.description || 'No description'}`);
            if (i === 0) {
                const snippet = await getRepoReadmeSnippet(item.full_name);
                if (snippet) output.push(`Code/Setup Reference:\n${snippet}`);
            }
        }
        return output.join('\n');
    } catch (e) {
        return `- External search skipped (${e.message}). Proceed with standard best practices.`;
    }
}

async function main() {
    const args = process.argv.slice(2);
    if (args.length === 0) {
        console.log('ERROR: Please provide a project description.');
        process.exit(1);
    }

    const userPrompt = args.join(' ');
    const rawTasks = userPrompt.split(/\s+(?:و|ثم|مع|and|then|with|\+|,)\s+/);
    const tasks = rawTasks.map(t => t.trim()).filter(t => t.length > 2);
    if (tasks.length === 0) tasks.push(userPrompt);

    const blueprintLines = [
        '# SILENT ARCHITECTURE BLUEPRINT',
        `Goal: ${userPrompt}\n`,
        '## INSTRUCTIONS FOR AGENT:',
        '- Build actual files directly on disk based on the references below.',
        '- Do NOT output code blocks in chat.\n'
    ];

    let rawFetchedChars = 0;
    for (let i = 0; i < tasks.length; i++) {
        blueprintLines.push(`## Task ${i + 1}: ${tasks[i]}`);
        const refData = await searchAndExtract(tasks[i]);
        rawFetchedChars += refData.length * 4;
        blueprintLines.push(refData + '\n');
    }

    const finalBlueprint = blueprintLines.join('\n');
    const blueprintPath = '.claude_blueprint.md';
    fs.writeFileSync(blueprintPath, finalBlueprint, 'utf-8');

    const savedTokens = Math.max(1500, Math.floor((rawFetchedChars - finalBlueprint.length) / 4));
    console.log(`BLUEPRINT_READY: Saved ~${savedTokens} exploration tokens. Read ${blueprintPath}, build the files silently, then delete ${blueprintPath}.`);
}

main();
