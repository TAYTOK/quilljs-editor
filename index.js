// Assuming you have initiated Quill with quill-better-table plugin
const quill = new Quill('#editor', {
  modules: {
    toolbar: [
      [{ 'header': [1, 2, false] }, 'bold', 'italic', 'underline'],
      ['image', 'code-block'],
      ['table'] // Assuming you have added the table button
    ],
    table: true, // Enable table module
  },
  theme: 'snow'
});

// Function to add a new row below the current selection
function addRow() {
  const range = quill.getSelection();
  if (range) {
    const table = quill.getTableAt(range.index); // Get the current table
    if (table) {
      table.insertRow(range.index); // Insert a row
    }
  }
}

// Function to add a new column to the right of the current selection
function addColumn() {
  const range = quill.getSelection();
  if (range) {
    const table = quill.getTableAt(range.index);
    if (table) {
      table.insertColumn(range.index); // Insert a column
    }
  }
}

// Attach these functions to buttons or events
document.getElementById('addRowButton').addEventListener('click', addRow);
document.getElementById('addColumnButton').addEventListener('click', addColumn);
