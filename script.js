const tabs = document.querySelectorAll(".tab");
const editors = document.querySelectorAll("textarea");
const output = document.getElementById("output");
const htmlEditor = document.getElementById("html");

/* Tab Switching */
tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        editors.forEach(e => e.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");
    });
});

/* Run Code */
function runCode() {
    const html = htmlEditor.value;
    const css = `<style>${document.getElementById("css").value}</style>`;
    const js = `<script>${document.getElementById("js").value}<\/script>`;

    output.srcdoc = html + css + js;
}

/* Clear */
function clearCode() {
    document.querySelector("textarea.active").value = "";
    runCode();
}

/* Reset */
function resetCode() {
    htmlEditor.value = `<div>
    <h1>Hello World</h1>
</div>`;

    document.getElementById("css").value = `body {
    font-family: Arial;
}`;

    document.getElementById("js").value = `console.log("Ready");`;

    runCode();
}

/* 🔥 AUTO-COMPLETE: div → <div></div> */
htmlEditor.addEventListener("keydown", function (e) {

    // Trigger on SPACE or ENTER
    if (e.key === "Enter") {

        const cursor = htmlEditor.selectionStart;
        const textBefore = htmlEditor.value.substring(0, cursor);

        // Match last typed word (tag name)
        const match = textBefore.match(/(\b[a-zA-Z][a-zA-Z0-9]*)$/);

        if (match) {
            const tag = match[1];

            // Prevent common text words
            const invalidTags = ["html", "body", "head", "title"];
            if (invalidTags.includes(tag)) return;

            e.preventDefault();

            const start = cursor - tag.length;
            const end = cursor;

            htmlEditor.value =
                htmlEditor.value.substring(0, start) +
                `<${tag}></${tag}>` +
                htmlEditor.value.substring(end);

            // Cursor inside tag
            const newCursor = start + tag.length + 2;
            htmlEditor.selectionStart = htmlEditor.selectionEnd = newCursor;
        }
    }
});

/* Auto Run */
editors.forEach(editor => {
    editor.addEventListener("input", runCode);
});

/* Init */
resetCode();
