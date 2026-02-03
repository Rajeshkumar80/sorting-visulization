# 🎯 SortLearn - Visual Sorting Algorithm Visualizer

An interactive, educational web application that helps beginners understand fundamental sorting algorithms through stunning visualizations, step-by-step explanations, and clean code examples.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## ✨ Features

### 🔢 Sorting Algorithms Included
| Algorithm | Time Complexity (Best/Avg/Worst) | Space Complexity | Stability |
|-----------|----------------------------------|------------------|-----------|
| **Bubble Sort** | O(n) / O(n²) / O(n²) | O(1) | Stable |
| **Insertion Sort** | O(n) / O(n²) / O(n²) | O(1) | Stable |
| **Selection Sort** | O(n²) / O(n²) / O(n²) | O(1) | Unstable |
| **Merge Sort** | O(n log n) / O(n log n) / O(n log n) | O(n) | Stable |
| **Quick Sort** | O(n log n) / O(n log n) / O(n²) | O(log n) | Unstable |
| **Heap Sort** | O(n log n) / O(n log n) / O(n log n) | O(1) | Unstable |
| **Counting Sort** | O(n + k) / O(n + k) / O(n + k) | O(k) | Stable |
| **Shell Sort** | O(n log n) / O(n^1.25) / O(n²) | O(1) | Unstable |

### 🎨 Visual Features
- **Real-time Animation**: Watch algorithms sort step-by-step with smooth animations
- **Color Coding**:
  - 🟠 **Orange**: Elements being compared
  - 🔴 **Red**: Elements being swapped
  - 🟢 **Green**: Sorted elements
- **Comparison Counter**: Track the number of comparisons made
- **Speed Control**: Adjust animation speed in real-time (even during sorting!)
- **Dark/Light Theme**: Toggle between themes for comfortable viewing

### 📚 Educational Content
- **Algorithm Theory**: Clear explanations of how each algorithm works
- **Step-by-Step Breakdown**: Detailed steps for each sorting process
- **Multi-Language Code**: View implementations in:
  - Python
  - Java
  - C

### 🎮 Interactive Controls
- **Array Size Slider**: Generate arrays from 5 to 50 elements
- **Randomize Button**: Generate new random arrays instantly
- **Visualize Button**: Start the sorting animation
- **Reset Button**: Stop and reset the current sorting process

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser!

### Installation

1. **Clone or Download** the repository:
   ```bash
   git clone https://github.com/Rajeshkumar80/sorting-visualization.git
   ```

2. **Open the application**:
   - Simply double-click on `index.html`, or
   - Open it in your browser: `file:///path/to/sorting-visualization/index.html`

### Usage

1. **Select an Algorithm** from the dropdown menu
2. **Choose a Programming Language** to view the code implementation
3. **Adjust the Array Size** using the slider (5-50 elements)
4. **Set the Speed** using the speed controller (Slow/Normal/Fast/Ultra Fast)
5. **Click "Randomize"** to generate a new random array
6. **Click "Visualize"** to start the animation
7. **Click "Reset"** to stop and reset

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Start sorting |
| `Escape` | Stop sorting |
| `R` | Generate new random array |

---

## 📁 Project Structure

```
sorting-visualization-mini/
├── index.html      # Main HTML structure
├── styles.css      # Styling and themes
├── main.js         # Sorting algorithms and logic
└── README.md       # This file
```

---

## 🔬 Algorithm Details

### Bubble Sort
Repeatedly steps through the list, compares adjacent elements, and swaps them if they're in the wrong order. Simple but inefficient for large datasets.

### Insertion Sort
Builds the sorted array one element at a time by inserting each element into its correct position. Efficient for small or nearly sorted arrays.

### Selection Sort
Finds the minimum element from the unsorted portion and moves it to the sorted portion. Simple but always performs O(n²) comparisons.

### Merge Sort
Divides the array into halves, recursively sorts them, and merges the sorted halves. Consistent O(n log n) performance but requires extra space.

### Quick Sort
Picks a pivot element and partitions the array around it. Generally fast but can degrade to O(n²) with poor pivot selection.

### Heap Sort
Uses a max-heap data structure to sort elements. In-place sorting with guaranteed O(n log n) performance.

### Counting Sort
Non-comparison based sort that works by counting occurrences. Very fast for integers with a limited range.

### Shell Sort
Improved insertion sort that compares elements separated by a gap. Efficient for medium-sized arrays.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and layout
- **CSS3**: Modern styling with:
  - CSS Variables for theming
  - Flexbox and Grid layouts
  - Smooth animations and transitions
  - Responsive design
- **JavaScript (ES6+)**: 
  - Async/await for animations
  - DOM manipulation
  - Event handling
  - Local storage for theme persistence

---

## 🎯 Learning Objectives

After using this tool, you will understand:
- How different sorting algorithms work visually
- The step-by-step process of each algorithm
- Why some algorithms are faster than others
- How to implement sorting algorithms in Python, Java, and C
- Time and space complexity concepts

---

## 📱 Responsive Design

The application is fully responsive and works on:
- 💻 Desktop computers
- 💻 Laptops
- 📱 Tablets
- 📱 Mobile phones

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

---

## 📧 Contact

- **Email**: rajesh752791@gmail.com
- **GitHub**: [Rajeshkumar80](https://github.com/Rajeshkumar80)

---

## 📜 License

This project is for educational purposes. Feel free to use and modify it for learning!

---

## 🙏 Acknowledgments

- Created for educational purposes to help students understand sorting algorithms
- Inspired by various algorithm visualization tools
- Special thanks to the computer science community

---

**Happy Sorting! 🎉**
