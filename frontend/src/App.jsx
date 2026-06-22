    import React from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import ShowBook from "./pages/ShowBook";
import CreateBook from "./pages/CreateBook";
import EditBook from "./pages/EditBook";
import DeleteBook from "./pages/DeleteBook";

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-cyan-50">
      
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md shadow-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent tracking-wide">
            BookStore
          </h1>

          <nav className="flex items-center gap-6">
            <a
              href="/"
              className="text-slate-700 hover:text-cyan-600 font-medium transition duration-300"
            >
              Home
            </a>

            <a
              href="/books/create"
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-xl shadow-md hover:scale-105 hover:shadow-lg transition duration-300"
            >
              + Add Book
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-white shadow-xl rounded-3xl p-6 border border-slate-100">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books/create" element={<CreateBook />} />
            <Route path="/books/:id" element={<ShowBook />} />
            <Route path="/books/edit/:id" element={<EditBook />} />
            <Route path="/books/delete/:id" element={<DeleteBook />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
