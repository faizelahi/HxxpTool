function obfuscateLine(s) {
s = s.trim();
if(!s) return s;
s = s.replace(/https?/i, m => m.toLowerCase() === 'https' ? 'hxxps' : 'hxxp');
s = s.replace(/\./g, '[.]');
s = s.replace(/\//g, '\\/');
return s;
}


function deobfuscateLine(s) {
s = s.trim();
if(!s) return s;
s = s.replace(/hxxps?/i, m => m.toLowerCase() === 'hxxps' ? 'https' : 'http');
s = s.replace(/\[\.\]|\(\.\)|\s+dot\s+|·/gi, '.');
s = s.replace(/\\\//g, '/');
return s;
}


// Obfuscate
document.getElementById('runObf').addEventListener('click', () => {
const lines = document.getElementById('inputObf').value.split('\n');
const result = lines.map(obfuscateLine).join('\n');
document.getElementById('outputObf').textContent = result;
});


document.getElementById('copyObf').addEventListener('click', () => {
navigator.clipboard.writeText(document.getElementById('outputObf').textContent);
});


document.getElementById('downloadObf').addEventListener('click', () => {
const blob = new Blob([document.getElementById('outputObf').textContent], {type: 'text/plain'});
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'obfuscate.txt';
a.click();
URL.revokeObjectURL(url);
});


// Deobfuscate
document.getElementById('runDeobf').addEventListener('click', () => {
const lines = document.getElementById('inputDeobf').value.split('\n');
const result = lines.map(deobfuscateLine).join('\n');
document.getElementById('outputDeobf').textContent = result;
});


document.getElementById('copyDeobf').addEventListener('click', () => {
navigator.clipboard.writeText(document.getElementById('outputDeobf').textContent);
});


document.getElementById('downloadDeobf').addEventListener('click', () => {
const blob = new Blob([document.getElementById('outputDeobf').textContent], {type: 'text/plain'});
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'deobfuscate.txt';
a.click();
URL.revokeObjectURL(url);
});
