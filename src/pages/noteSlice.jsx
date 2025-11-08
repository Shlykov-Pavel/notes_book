import {createSlice, nanoid} from '@reduxjs/toolkit'

const initialState = {
    notes: []
}

const notesSlice = createSlice({
    name: "notes",
    initialState,
    reducers: {
        // добавление заметки
        create: {
            reducer: (state, action) => {
                state.notes.push(action.payload);
            },
            prepare: (noteText) => {
                const id = nanoid();
                return {payload: {id, text: noteText}}
            },
        },
        // удаление всех заметок
        clear(state) {
            state.notes = [];
        },
        // удаление заметов по id
        deleteById: {
            reducer: (state, action) => {
                state.notes = state.notes.filter(item => item.id !== action.payload);
            },
            prepare: (id) => {
                return {payload: id}
            },
        },
    },
    selectors: {
        allNotes: (state) => state.notes
    },
})

export const {create, clear, deleteById} = notesSlice.actions
export const {allNotes} = notesSlice.selectors
export default notesSlice.reducer