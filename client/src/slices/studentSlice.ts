import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Student } from "../types/type";
import axios from "axios";

type studentState = {
    students: Student[],
    loading: boolean,
    error: null | string,

    search: string,
    gradeFilter: string,
    sortBy: "name" | "age",
    sortDir: "asc" | "desc",

    openForm: boolean,
    editing?: Partial<Student>
}

const initialState: studentState = {
    students: [],
    loading: false,
    error: null,
    search: "",
    gradeFilter: "all",
    sortBy: "name",
    sortDir: "asc",
    openForm: false,
    editing: undefined,
}

export const getAllStudents = createAsyncThunk("getAllStudent", async () => {
    const reponse = await axios.get<Student[]>("http://localhost:5000/students")
    return reponse.data
})

export const addStudents = createAsyncThunk("addStudent", async (student: Omit<Student, "id">) => {
    const reponse = await axios.post<Student>("http://localhost:5000/students")
    console.log(student)
    return reponse.data
})

export const updateStudents = createAsyncThunk("updateStudent", async (student: Student) => {
    const reponse = await axios.put<Student>(`http://localhost:5000/students/${student.id}`, student)
    return reponse.data
})

export const deleteStudents = createAsyncThunk("deleteStudent", async (id: string) => {
    const reponse = await axios.delete(`http://localhost:5000/students/${id}`)
    return reponse.data
})
const studentSlice = createSlice({
    name: "StudentSlice",
    initialState,
    reducers: {
        setSearch(state, action: PayloadAction<string>) {
            state.search = action.payload
        },
        setFilter(state, action: PayloadAction<string>) {
            state.gradeFilter = action.payload
        },
        setSort(state, action: PayloadAction<{ by: "name" | "age"; dir: "asc" | "desc" }>) {
            state.sortBy = action.payload.by
            state.sortDir = action.payload.dir
        },
        clearFilters(state) {
            state.search = ""
            state.gradeFilter = ""
            state.sortBy = "name"
            state.sortDir = "asc"

        },
        setOpenForm(state, action: PayloadAction<boolean>) {
            state.openForm = action.payload
        },
        setEditting(state, action: PayloadAction<Student | undefined>) {
            state.editing = action.payload
        },
        setGradeFilter(state, action: PayloadAction<string>) {
            state.gradeFilter = action.payload
        }

    },
    extraReducers(builder) {
        builder.addCase(getAllStudents.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(getAllStudents.fulfilled, (state, { payload }) => {
                state.loading = false;
                state.students = payload;
            })
            .addCase(getAllStudents.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "failed";
            })
            .addCase(addStudents.fulfilled, (state, { payload }) => {
                state.students.push(payload);
            })
            .addCase(deleteStudents.fulfilled, (state, { payload }) => {
                state.students = state.students.filter(stu => stu.id != payload)
            })
    }
})

export const {
    setSearch,
    setFilter,
    setEditting,
    setOpenForm,
    setSort,
    clearFilters,
    setGradeFilter
} = studentSlice.actions
export const StudentSliceReducer = studentSlice.reducer