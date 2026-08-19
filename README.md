# 📝 QuickNotes

QuickNotes is a full-stack note management web application developed as a major academic project.

The application allows users to create, view, search, edit, and delete notes through a simple and responsive web interface.

---

## 📌 Project Overview

QuickNotes provides a simple digital platform for managing personal notes.

The project demonstrates how a modern frontend can communicate with a backend REST API to perform CRUD operations.

### Main Operations

- Create notes
- Read notes
- Search notes
- Update notes
- Delete notes
- Store notes persistently
- Responsive user interface

---

## 🎯 Objectives

The main objectives of this project are:

1. To develop a full-stack web application.
2. To implement CRUD operations.
3. To understand frontend and backend communication.
4. To develop REST API endpoints.
5. To implement persistent data storage.
6. To create a responsive and user-friendly interface.
7. To understand Git and GitHub for version control.

---

## 🚀 Features

### 📝 Create Notes

Users can create a new note by entering:

- Note title
- Note content

### 👀 View Notes

All saved notes are displayed on the home page.

### 🔍 Search Notes

Users can search notes by title or content.

### ✏️ Edit Notes

Existing notes can be updated.

### 🗑️ Delete Notes

Users can delete notes they no longer need.

### 💾 Persistent Storage

Notes are stored in a JSON file on the backend.

### 📱 Responsive Design

The interface is designed to work on desktop and mobile screen sizes.

---

## 🛠️ Technologies Used

### Frontend

- Next.js
- React
- JavaScript
- CSS

### Backend

- Node.js
- Express.js
- CORS

### Storage

- JSON file

### Version Control

- Git
- GitHub

---

## 🏗️ System Architecture

```text
                 ┌─────────────────────┐
                 │       User          │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │     Next.js         │
                 │     Frontend        │
                 │  localhost:3000     │
                 └──────────┬──────────┘
                            │
                       HTTP Requests
                            │
                            ▼
                 ┌─────────────────────┐
                 │   Express Backend   │
                 │   localhost:5000    │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │     notes.json      │
                 │   Data Storage      │
                 └─────────────────────┘# QuickNotesProject
