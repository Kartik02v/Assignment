"use client"

import { useState } from "react"
import response1 from "../src/data/response1.json"
import response2 from "../src/data/response2.json"
import "../src/styles/CataloguePage.css"

export default function CataloguePage({ onLogout }) {
  const [currentDataset, setCurrentDataset] = useState("response1")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")

  const itemsPerPage = 10

  // Get current dataset
  const dataset = currentDataset === "response1" ? response1 : response2

  // Get all categories
  const categories = Object.keys(dataset.categories)

  // Get items for selected category
  const selectedCategoryData = selectedCategory ? dataset.categories[selectedCategory] : {}
  const items = Object.keys(selectedCategoryData).map((key) => ({
    id: key,
    name: key,
    category: selectedCategory,
    description: `${selectedCategory} - ${key}`,
  }))

  // Filter items by search
  const filteredItems = items.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))

  // Paginate
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedItems = filteredItems.slice(startIndex, startIndex + itemsPerPage)

  // Reset to page 1 when dataset or category changes
  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleDatasetSwitch = (dataset) => {
    setCurrentDataset(dataset)
    setSelectedCategory("")
    setCurrentPage(1)
  }

  return (
    <div className="catalogue-container">
      {/* Header */}
      <header className="catalogue-header">
        <div className="header-left">
          <span className="logo">IndoEcommerce</span>
          <input
            type="text"
            placeholder="Search"
            className="header-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <nav className="header-nav">
          <a href="#formatted">Formatted</a>
          <a href="#calendar">Calendar</a>
          <a href="#table">Table</a>
          <button onClick={onLogout} className="logout-button">
            Logout
          </button>
        </nav>
      </header>

      <div className="catalogue-content">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="dataset-selector">
            <button
              className={`dataset-btn ${currentDataset === "response1" ? "active" : ""}`}
              onClick={() => handleDatasetSwitch("response1")}
            >
              Economic Monitor
            </button>
            <button
              className={`dataset-btn ${currentDataset === "response2" ? "active" : ""}`}
              onClick={() => handleDatasetSwitch("response2")}
            >
              Global Indicators
            </button>
          </div>

          <div className="categories-section">
            <h3>Categories</h3>
            <ul className="categories-list">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    className={`category-btn ${selectedCategory === category ? "active" : ""}`}
                    onClick={() => handleCategorySelect(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {selectedCategory ? (
            <>
              <div className="content-header">
                <h2>{selectedCategory}</h2>
                <div className="filter-controls">
                  <button className="filter-btn">⚙️ Filters</button>
                  <button className="filter-btn">📊 Chart</button>
                  <button className="filter-btn">📥 Export</button>
                </div>
              </div>

              {/* Data Table */}
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Item Name</th>
                      <th>Description</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedItems.length > 0 ? (
                      paginatedItems.map((item) => (
                        <tr key={item.id}>
                          <td>{item.name}</td>
                          <td>{item.description}</td>
                          <td>
                            <div className="action-buttons">
                              <button className="action-btn">👁️</button>
                              <button className="action-btn">📋</button>
                              <button className="action-btn">⭐</button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="no-data">
                          No items found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>
                    Previous
                  </button>

                  <div className="page-info">
                    Page {currentPage} of {totalPages}
                  </div>

                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}

              <div className="results-info">
                Showing {paginatedItems.length} of {filteredItems.length} results
              </div>
            </>
          ) : (
            <div className="no-selection">
              <p>Select a category from the left sidebar to view items</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
