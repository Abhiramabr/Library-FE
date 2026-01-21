import React, { useEffect, useState } from 'react'
import { addBook, deleteBook, editBook, getBooks } from '../services/allAPI'

const Home = () => {

  const [formData, setFormData] = useState({
    bookName: '',
    author: '',
    year: ''
  })

  const [bookData, setBookData] = useState([])
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {
    try {
      let apiResponse = await getBooks()
      if (apiResponse.status === 200) {
        setBookData(apiResponse.data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  
  const addClick = async () => {
    try {
      let apiResponse = await addBook(formData)
      if (apiResponse.status === 201) {
        alert('Book Added')
        getData()
        setFormData({ bookName: '', author: '', year: '' })
      }
    } catch (error) {
      console.log(error)
    }
  }


  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteBook(id)
      if (apiResponse.status === 200) {
        alert('Book Deleted')
        getData()
      }
    } catch (error) {
      console.log(error)
    }
  }

 
  const editClick = (book) => {
    setFormData({
      bookName: book.bookName,
      author: book.author,
      year: book.year
    })
    setEditId(book.id)
    setIsEdit(true)
  }


  const editFn = async () => {
    try {
      let apiResponse = await editBook(editId, formData)
      if (apiResponse.status === 200) {
        alert('Book Updated')
        getData()
        setIsEdit(false)
        setFormData({ bookName: '', author: '', year: '' })
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <div className="text-center">
        <h1 className="text-3xl font-semibold">Library App</h1>

        
        <input
          value={formData.bookName}
          onChange={(e) =>
            setFormData({ ...formData, bookName: e.target.value })
          }
          placeholder="Book Name"
          className="ring-2 p-1 m-2"
        />

       
        <input
          value={formData.author}
          onChange={(e) =>
            setFormData({ ...formData, author: e.target.value })
          }
          placeholder="Author"
          className="ring-2 p-1 m-2"
        />

      
        <input
          value={formData.year}
          onChange={(e) =>
            setFormData({ ...formData, year: e.target.value })
          }
          placeholder="Year"
          className="ring-2 p-1 m-2"
        />

        {
          isEdit
            ? <button onClick={editFn} className="bg-orange-600 px-3 py-2 text-white rounded">
                Edit Book
              </button>
            : <button onClick={addClick} className="bg-blue-600 px-3 py-2 text-white rounded">
                Add Book
              </button>
        }
      </div>

      {
        bookData.length > 0 ? (
          <table className="min-w-full mt-6 border text-center">
            <thead className="bg-gray-600 text-white">
              <tr>
                <th>#</th>
                <th>Book</th>
                <th>Author</th>
                <th>Year</th>
                <th>Options</th>
              </tr>
            </thead>
            <tbody>
              {
                bookData.map((eachBook, index) => (
                  <tr key={index} className="border">
                    <td>{index + 1}</td>
                    <td>{eachBook.bookName}</td>
                    <td>{eachBook.author}</td>
                    <td>{eachBook.year}</td>
                    <td>
                      <button
                        onClick={() => editClick(eachBook)}
                        className="bg-blue-500 text-white px-2 mx-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDeleteClick(eachBook.id)}
                        className="bg-red-500 text-white px-2 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        ) : <h2 className="text-center mt-5">No Books Added</h2>
      }
    </>
  )
}

export default Home
