const chalk = require('chalk');
const Note = require('./models/Note')


async function addNote(title, owner) {
  await Note.create({ title, owner });
}

async function getNotes() {
  const notes = await Note.find(); 

  return notes
}


async function removeNote(id, owner) {
  const result = await Note.deleteOne({ _id: id, owner });

    if (result.matchedCount === 0) {
      throw new Error("No note to delete");
    }
  console.log(chalk.red(`Note remove ${id}`));
}

async function editNote(noteNew, owner) {
  const result = await Note.updateOne({ _id: noteNew.id, owner }, { title: noteNew.title });

  if(result.matchedCount === 0){
    throw new Error('No note to edit')
  }
  
}


module.exports = {
  addNote,
  removeNote,
  getNotes,
  editNote,
};
