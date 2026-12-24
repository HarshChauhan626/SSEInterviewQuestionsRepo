const fs = require('fs');
const path = require('path');

const mdPath = path.join(__dirname, 'docs', 'systemdesignterminology.md');

// Read files
const mdContent = fs.readFileSync(mdPath, 'utf8');


// Image mapping
const imageMap = {
    1: "DistributedSystems.webp",
    2: "ScalabilityConcepts.webp",
    3: "LoadBalancing.webp",
    4: "ReliabilityAndResilience.webp",
    5: "DatabaseFundamentals.webp",
    6: "DatabaseScalingAndManagement.webp",
    7: "StorageSystems.webp",
    8: "SQLConcepts.webp",
    9: "NoSQLConcepts.webp",
    10: "CachingConcepts.webp",
    11: "EventQueueConcepts.webp",
    12: "EventDrivenConcepts.webp",
    13: "MicorservicesConcepts.webp",
    14: "APIDesignConcepts.webp",
    15: "SecurityConcepts.webp",
    16: "ObservabilityConcepts.webp",
    17: "KubernetesConcepts.webp",
    18: "CDNNetworkingConcepts.webp",
    19: "SearchSystemConcepts.webp",
    20: "ArchitecturePatternConcepts.webp",
    21: "MetricsConcepts.webp"
};

// Parse MD
const lines = mdContent.split('\n');
const categories = [];
let currentCategory = null;

const sectionRegex = /^## (\d+)\. (.*)/;
const termRegex = /^- \*\*(.*?)\*\*\s*[—:-]\s*(.*)/;

for (let line of lines) {
    line = line.trim();
    
    const secMatch = line.match(sectionRegex);
    if (secMatch) {
        const id = parseInt(secMatch[1], 10);
        const name = secMatch[2].trim();
        
        currentCategory = {
            id,
            name,
            terms: [],
            img: imageMap[id] ? `images/systemdesignterminology/${imageMap[id]}` : null
        };
        categories.push(currentCategory);
        continue;
    }
    
    const termMatch = line.match(termRegex);
    if (termMatch && currentCategory) {
        currentCategory.terms.push({
            name: termMatch[1].trim(),
            desc: termMatch[2].trim()
        });
    }
}

// The page itself is systemdesignterminology.html; only the terms are generated.
fs.writeFileSync(path.join(__dirname, 'assets/data/terms.js'), '// Built by convert_terminology.js from docs/systemdesignterminology.md.\nwindow.TERMS = ' + JSON.stringify(categories, null, 1) + ';\n');
console.log(`Wrote ${categories.reduce((n, x) => n + x.terms.length, 0)} terms in ${categories.length} categories`);
