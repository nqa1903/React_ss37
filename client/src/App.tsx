import React, { useEffect, useMemo } from "react";
import { Button } from "@mui/material";
import { useAppDispatch, useAppSelector } from "./hooks/customHook";
import {
  getAllStudents,
  addStudents,
  updateStudents,
  deleteStudents,
  setOpenForm,
  setEditting,
  setSearch,
  setGradeFilter,
  setSort,
  clearFilters,
} from "./slices/studentSlice";
import StudentForm from "./features/students/StudentForm";
import StudentList from "./features/students/StudentList";
import StudentSearchSortFilter from "./features/students/StudentSearchSortFilter";
import type { Student } from "./types/type";

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const { students, openForm, editing, search, gradeFilter, sortBy, sortDir } =
    useAppSelector((s) => s.students);

  // Tính grades
  const grades = useMemo(() => {
    return Array.from(new Set(students.map((s: Student) => s.grade))).sort();
  }, [students]);

  // Fetch students khi mount
  useEffect(() => {
    dispatch(getAllStudents());
  }, [dispatch]);

  // Filter & sort
  const filteredSorted = useMemo(() => {
    let out = students.slice();

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      out = out.filter((s: Student) => s.name.toLowerCase().includes(q));
    }

    if (gradeFilter !== "all") {
      out = out.filter((s: Student) => s.grade === gradeFilter);
    }

    out.sort((a: Student, b: Student) => {
      if (sortBy === "name") {
        const r = a.name.localeCompare(b.name);
        return sortDir === "asc" ? r : -r;
      } else {
        const r = a.age - b.age;
        return sortDir === "asc" ? r : -r;
      }
    });

    return out;
  }, [students, search, gradeFilter, sortBy, sortDir]);

  // Handlers
  const handleAddClick = () => {
    dispatch(setEditting(undefined));
    dispatch(setOpenForm(true));
  };

  const handleEdit = (student: typeof students[0]) => {
    dispatch(setEditting(student));
    dispatch(setOpenForm(true));
  };

  const handleDelete = (id: string) => {
    if (!confirm("Xác nhận xóa học sinh?")) return;
    dispatch(deleteStudents(id));
  };

  const handleSubmit = (data: Student) => {
    if (data.id) {
      dispatch(updateStudents(data));
    } else {
      dispatch(addStudents(data));
    }
    dispatch(setOpenForm(false));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">🎓 Student Manager</h1>

      <div className="flex gap-4 mb-4">
        <Button variant="contained" color="primary" onClick={handleAddClick}>
          Add Student
        </Button>
      </div>

      <StudentSearchSortFilter
        search={search}
        gradeFilter={gradeFilter}
        sortBy={sortBy}
        sortDir={sortDir}
        grades={grades}
        onSearchChange={(value) => dispatch(setSearch(value))}
        onGradeChange={(value) => dispatch(setGradeFilter(value))}
        onSortChange={(by, dir) => dispatch(setSort({ by, dir }))}
        onClear={handleClearFilters}
      />

      <div className="mt-6">
        <StudentList
          students={filteredSorted}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <StudentForm
        open={openForm}
        initial={editing}
        onClose={() => dispatch(setOpenForm(false))}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default App;
