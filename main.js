// ===== GLOBAL VARIABLES AND STATE MANAGEMENT =====
let currentArray = [];
let isAnimating = false;
let animationSpeed = 300; // milliseconds
let currentAlgorithm = 'bubble';
let currentLanguage = 'python';
let comparisonCount = 0;

// ===== DOM ELEMENTS =====
const arrayContainer = document.getElementById('array-container');
const algorithmSelect = document.getElementById('algorithm-select');
const languageSelect = document.getElementById('language-select');
const arraySizeSlider = document.getElementById('array-size');
const sizeDisplay = document.getElementById('size-display');
const visualizeBtn = document.getElementById('visualize-btn');
const resetBtn = document.getElementById('reset-btn');
const randomizeBtn = document.getElementById('randomize-btn');
const statusText = document.getElementById('status-text');
const comparisonCountDisplay = document.getElementById('comparison-count');
const codeDisplay = document.getElementById('code-display');
const algorithmExplanation = document.getElementById('algorithm-explanation');
const stepsExplanation = document.getElementById('steps-explanation');
const themeSwitch = document.getElementById('theme-switch');
const speedSelect = document.getElementById('speed-select');

// ===== ALGORITHM EXPLANATIONS =====
const algorithmExplanations = {
    bubble: {
        theory: "Bubble Sort is one of the simplest sorting algorithms. It repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted. The algorithm gets its name from the way smaller elements 'bubble' to the top of the list.",
        steps: `
            <ol>
                <li>Start with the first element in the array</li>
                <li>Compare it with the next element</li>
                <li>If they are in wrong order, swap them</li>
                <li>Move to the next pair and repeat</li>
                <li>Continue until no more swaps are needed</li>
                <li>Each pass guarantees the largest element reaches its correct position</li>
            </ol>
        `
    },
    insertion: {
        theory: "Insertion Sort builds the final sorted array one item at a time. It works by taking elements from the unsorted portion and inserting them at the correct position in the sorted portion. It's efficient for small datasets and nearly sorted arrays.",
        steps: `
            <ol>
                <li>Start from the second element (index 1)</li>
                <li>Compare it with elements in the sorted portion (left side)</li>
                <li>Shift larger elements one position to the right</li>
                <li>Insert the current element in its correct position</li>
                <li>Repeat for all remaining elements</li>
                <li>The left portion remains sorted at each step</li>
            </ol>
        `
    },
    merge: {
        theory: "Merge Sort is a divide-and-conquer algorithm that divides the array into smaller subarrays, sorts them individually, and then merges them back together. It has a consistent O(n log n) time complexity and is stable, meaning equal elements maintain their relative order.",
        steps: `
            <ol>
                <li>Divide the array into two halves</li>
                <li>Recursively sort both halves</li>
                <li>Merge the two sorted halves back together</li>
                <li>Compare elements from both halves</li>
                <li>Place smaller element in the merged array first</li>
                <li>Continue until all elements are merged</li>
            </ol>
        `
    },
    quick: {
        theory: "Quick Sort is a highly efficient divide-and-conquer algorithm that picks a 'pivot' element and partitions the array around it. Elements smaller than the pivot go to the left, larger elements go to the right. It then recursively sorts the subarrays.",
        steps: `
            <ol>
                <li>Choose a pivot element (usually the last element)</li>
                <li>Partition: move smaller elements to the left of pivot</li>
                <li>Move larger elements to the right of pivot</li>
                <li>Place pivot in its correct sorted position</li>
                <li>Recursively apply the same process to left and right subarrays</li>
                <li>Base case: arrays with 0 or 1 element are already sorted</li>
            </ol>
        `
    },
    selection: {
        theory: "Selection Sort divides the array into sorted and unsorted portions. It repeatedly finds the minimum element from the unsorted portion and moves it to the end of the sorted portion. It's simple but inefficient for large datasets with O(n²) time complexity.",
        steps: `
            <ol>
                <li>Start with the first position as the current position</li>
                <li>Find the minimum element in the remaining unsorted array</li>
                <li>Swap the minimum element with the element at current position</li>
                <li>Move to the next position</li>
                <li>Repeat until the entire array is sorted</li>
                <li>Each iteration places one element in its final sorted position</li>
            </ol>
        `
    },
    heap: {
        theory: "Heap Sort uses a binary heap data structure to sort elements. It first builds a max heap from the array, then repeatedly extracts the maximum element and places it at the end. It has O(n log n) time complexity and sorts in-place.",
        steps: `
            <ol>
                <li>Build a max heap from the input array</li>
                <li>The largest element is now at the root of the heap</li>
                <li>Swap the root with the last element</li>
                <li>Reduce heap size by 1 and heapify the root</li>
                <li>Repeat steps 2-4 until heap size is 1</li>
                <li>Array is now sorted in ascending order</li>
            </ol>
        `
    },
    counting: {
        theory: "Counting Sort is a non-comparison based sorting algorithm that works by counting the occurrences of each unique element. It's extremely efficient when the range of input values (k) is not significantly greater than the number of elements (n). It has O(n + k) time complexity.",
        steps: `
            <ol>
                <li>Find the maximum value in the array to determine range</li>
                <li>Create a count array of size (max + 1) initialized to zeros</li>
                <li>Count occurrences of each element in the input array</li>
                <li>Modify count array to store cumulative counts</li>
                <li>Build the output array by placing elements at their correct positions</li>
                <li>Copy the output array back to the original array</li>
            </ol>
        `
    },
    shell: {
        theory: "Shell Sort is an optimization of Insertion Sort that allows exchange of far items. It starts by sorting elements far apart from each other and progressively reduces the gap between elements. The gap sequence used affects the time complexity significantly.",
        steps: `
            <ol>
                <li>Start with a large gap (usually n/2)</li>
                <li>Perform gapped insertion sort for each gap size</li>
                <li>Compare elements that are 'gap' positions apart</li>
                <li>Swap if they are in the wrong order</li>
                <li>Reduce the gap (usually by half) and repeat</li>
                <li>Final pass with gap=1 is a standard insertion sort</li>
            </ol>
        `
    }
};

// ===== CODE TEMPLATES FOR DIFFERENT LANGUAGES =====
const codeTemplates = {
    bubble: {
        python: `def bubble_sort(arr):
    n = len(arr)
    # Traverse through all array elements
    for i in range(n):
        # Last i elements are already sorted
        for j in range(0, n - i - 1):
            # Swap if element is greater than next
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
        java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`,
        c: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`
    },
    insertion: {
        python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        # Move elements greater than key one position ahead
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
        java: `public static void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
        c: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`
    },
    merge: {
        python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    
    return merge(left, right)

def merge(left, right):
    result = []
    i, j = 0, 0
    
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
        java: `public static void mergeSort(int[] arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

public static void merge(int[] arr, int left, int mid, int right) {
    int[] leftArr = new int[mid - left + 1];
    int[] rightArr = new int[right - mid];
    
    System.arraycopy(arr, left, leftArr, 0, leftArr.length);
    System.arraycopy(arr, mid + 1, rightArr, 0, rightArr.length);
    
    int i = 0, j = 0, k = left;
    while (i < leftArr.length && j < rightArr.length) {
        if (leftArr[i] <= rightArr[j]) {
            arr[k++] = leftArr[i++];
        } else {
            arr[k++] = rightArr[j++];
        }
    }
    
    while (i < leftArr.length) arr[k++] = leftArr[i++];
    while (j < rightArr.length) arr[k++] = rightArr[j++];
}`,
        c: `void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;
    int leftArr[n1], rightArr[n2];
    
    for (int i = 0; i < n1; i++)
        leftArr[i] = arr[left + i];
    for (int j = 0; j < n2; j++)
        rightArr[j] = arr[mid + 1 + j];
    
    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (leftArr[i] <= rightArr[j]) {
            arr[k] = leftArr[i];
            i++;
        } else {
            arr[k] = rightArr[j];
            j++;
        }
        k++;
    }
    
    while (i < n1) {
        arr[k] = leftArr[i];
        i++; k++;
    }
    while (j < n2) {
        arr[k] = rightArr[j];
        j++; k++;
    }
}`
    },
    quick: {
        python: `def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    
    if low < high:
        pivot_index = partition(arr, low, high)
        quick_sort(arr, low, pivot_index - 1)
        quick_sort(arr, pivot_index + 1, high)
    
    return arr

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
        java: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pivotIndex = partition(arr, low, high);
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}

public static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    
    return i + 1;
}`,
        c: `void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pivotIndex = partition(arr, low, high);
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    
    return i + 1;
}`
    },
    selection: {
        python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        # Find minimum element in remaining unsorted array
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        # Swap the found minimum with first element
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
        java: `public static void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        // Find the minimum element in unsorted array
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        // Swap the found minimum with first element
        int temp = arr[minIdx];
        arr[minIdx] = arr[i];
        arr[i] = temp;
    }
}`,
        c: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        // Find the minimum element in unsorted array
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        // Swap the found minimum with first element
        int temp = arr[minIdx];
        arr[minIdx] = arr[i];
        arr[i] = temp;
    }
}`
    },
    heap: {
        python: `def heap_sort(arr):
    n = len(arr)
    
    # Build max heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    
    # Extract elements from heap one by one
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]  # Swap
        heapify(arr, i, 0)
    
    return arr

def heapify(arr, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2
    
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)`,
        java: `public static void heapSort(int[] arr) {
    int n = arr.length;
    
    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements from heap one by one
    for (int i = n - 1; i > 0; i--) {
        // Swap current root to end
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        heapify(arr, i, 0);
    }
}

public static void heapify(int[] arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest])
        largest = left;
    if (right < n && arr[right] > arr[largest])
        largest = right;
    
    if (largest != i) {
        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        heapify(arr, n, largest);
    }
}`,
        c: `void heapSort(int arr[], int n) {
    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);
    
    // Extract elements from heap one by one
    for (int i = n - 1; i > 0; i--) {
        // Swap current root to end
        int temp = arr[0];
        arr[0] = arr[i];
        arr[i] = temp;
        
        heapify(arr, i, 0);
    }
}

void heapify(int arr[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest])
        largest = left;
    if (right < n && arr[right] > arr[largest])
        largest = right;
    
    if (largest != i) {
        int temp = arr[i];
        arr[i] = arr[largest];
        arr[largest] = temp;
        heapify(arr, n, largest);
    }
}`
    },
    counting: {
        python: `def counting_sort(arr):
    if not arr:
        return arr
    
    max_val = max(arr)
    min_val = min(arr)
    range_val = max_val - min_val + 1
    
    # Create count array
    count = [0] * range_val
    output = [0] * len(arr)
    
    # Store count of each element
    for num in arr:
        count[num - min_val] += 1
    
    # Store cumulative count
    for i in range(1, len(count)):
        count[i] += count[i - 1]
    
    # Build output array
    for i in range(len(arr) - 1, -1, -1):
        output[count[arr[i] - min_val] - 1] = arr[i]
        count[arr[i] - min_val] -= 1
    
    return output`,
        java: `public static void countingSort(int[] arr) {
    if (arr.length == 0) return;
    
    int max = Arrays.stream(arr).max().getAsInt();
    int min = Arrays.stream(arr).min().getAsInt();
    int range = max - min + 1;
    
    int[] count = new int[range];
    int[] output = new int[arr.length];
    
    // Store count of each element
    for (int num : arr) {
        count[num - min]++;
    }
    
    // Store cumulative count
    for (int i = 1; i < count.length; i++) {
        count[i] += count[i - 1];
    }
    
    // Build output array
    for (int i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // Copy output to arr
    System.arraycopy(output, 0, arr, 0, arr.length);
}`,
        c: `void countingSort(int arr[], int n) {
    if (n == 0) return;
    
    int max = arr[0], min = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > max) max = arr[i];
        if (arr[i] < min) min = arr[i];
    }
    
    int range = max - min + 1;
    int count[range], output[n];
    memset(count, 0, sizeof(count));
    
    // Store count of each element
    for (int i = 0; i < n; i++)
        count[arr[i] - min]++;
    
    // Store cumulative count
    for (int i = 1; i < range; i++)
        count[i] += count[i - 1];
    
    // Build output array
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i] - min] - 1] = arr[i];
        count[arr[i] - min]--;
    }
    
    // Copy output to arr
    for (int i = 0; i < n; i++)
        arr[i] = output[i];
}`
    },
    shell: {
        python: `def shell_sort(arr):
    n = len(arr)
    gap = n // 2  # Start with a big gap
    
    # Reduce gap until it becomes 1
    while gap > 0:
        # Perform gapped insertion sort
        for i in range(gap, n):
            temp = arr[i]
            j = i
            
            # Shift elements until correct position found
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            
            arr[j] = temp
        
        gap //= 2  # Reduce gap
    
    return arr`,
        java: `public static void shellSort(int[] arr) {
    int n = arr.length;
    
    // Start with a big gap, reduce by half
    for (int gap = n / 2; gap > 0; gap /= 2) {
        // Perform gapped insertion sort
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            
            // Shift elements until correct position found
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            
            arr[j] = temp;
        }
    }
}`,
        c: `void shellSort(int arr[], int n) {
    // Start with a big gap, reduce by half
    for (int gap = n / 2; gap > 0; gap /= 2) {
        // Perform gapped insertion sort
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            
            // Shift elements until correct position found
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            
            arr[j] = temp;
        }
    }
}`
    }
};

// ===== UTILITY FUNCTIONS =====

// Generate random array
function generateRandomArray(size) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 200) + 5);
    }
    return arr;
}

// Create visual representation of array - FIXED VERSION
function renderArray(array = currentArray) {
    arrayContainer.innerHTML = '';
    const containerWidth = arrayContainer.offsetWidth - 40; // Account for padding
    const barWidth = Math.max(8, (containerWidth - (array.length * 2)) / array.length);

    array.forEach((value, index) => {
        const bar = document.createElement('div');
        bar.className = 'array-bar';
        bar.style.height = `${Math.max(20, value)}px`;
        bar.style.width = `${barWidth}px`;
        bar.setAttribute('data-value', value);
        bar.setAttribute('data-index', index);

        // Add value text for better visibility
        const valueText = document.createElement('span');
        valueText.textContent = value;
        valueText.style.position = 'absolute';
        valueText.style.bottom = '5px';
        valueText.style.left = '50%';
        valueText.style.transform = 'translateX(-50%)';
        valueText.style.fontSize = '10px';
        valueText.style.color = 'white';
        valueText.style.fontWeight = 'bold';
        bar.style.position = 'relative';
        bar.appendChild(valueText);

        arrayContainer.appendChild(bar);
    });
}

// Add delay for animations
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Update status and comparison count
function updateStatus(status, comparisons = comparisonCount) {
    statusText.textContent = status;
    comparisonCountDisplay.textContent = `Comparisons: ${comparisons}`;
}

// Highlight bars during operations - IMPROVED VERSION
function highlightBars(indices, className) {
    // Remove previous highlights first
    removeHighlights();

    const bars = arrayContainer.children;
    indices.forEach(index => {
        if (bars[index] && index >= 0 && index < bars.length) {
            bars[index].classList.add(className);
        }
    });
}

// Remove all highlights
function removeHighlights() {
    const bars = arrayContainer.children;
    Array.from(bars).forEach(bar => {
        bar.classList.remove('comparing', 'swapping');
    });
}

// Mark bars as sorted
function markAsSorted(indices) {
    const bars = arrayContainer.children;
    indices.forEach(index => {
        if (bars[index] && index >= 0 && index < bars.length) {
            bars[index].classList.add('sorted');
        }
    });
}

// Update code display and explanations
function updateCodeAndExplanations() {
    const algorithm = algorithmSelect.value;
    const language = languageSelect.value;

    // Update code
    if (codeTemplates[algorithm] && codeTemplates[algorithm][language]) {
        codeDisplay.textContent = codeTemplates[algorithm][language];
    }

    // Update explanations
    if (algorithmExplanations[algorithm]) {
        algorithmExplanation.textContent = algorithmExplanations[algorithm].theory;
        stepsExplanation.innerHTML = algorithmExplanations[algorithm].steps;
    }

    // Update complexity display
    updateComplexityDisplay(algorithm);

    currentAlgorithm = algorithm;
    currentLanguage = language;
}

// Complexity information for all algorithms
const complexities = {
    bubble: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    insertion: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    selection: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
    merge: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)' },
    quick: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)' },
    heap: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)' },
    counting: { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)', space: 'O(k)' },
    shell: { best: 'O(n log n)', average: 'O(n^1.25)', worst: 'O(n²)', space: 'O(1)' }
};

// Update complexity display
function updateComplexityDisplay(algorithm) {
    const info = complexities[algorithm];
    if (info) {
        const bestEl = document.getElementById('best-complexity');
        const avgEl = document.getElementById('avg-complexity');
        const worstEl = document.getElementById('worst-complexity');
        const spaceEl = document.getElementById('space-complexity');

        if (bestEl) bestEl.textContent = info.best;
        if (avgEl) avgEl.textContent = info.average;
        if (worstEl) worstEl.textContent = info.worst;
        if (spaceEl) spaceEl.textContent = info.space;
    }
}

// ===== SORTING ALGORITHM IMPLEMENTATIONS - FIXED VERSIONS =====

// Bubble Sort with Animation - FIXED
async function bubbleSortAnimated(arr) {
    const n = arr.length;
    comparisonCount = 0;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (!isAnimating) return;

            // Show comparison
            highlightBars([j, j + 1], 'comparing');
            updateStatus(`Comparing ${arr[j]} and ${arr[j + 1]}`, ++comparisonCount);
            await delay(animationSpeed);

            if (arr[j] > arr[j + 1]) {
                // Show swap
                highlightBars([j, j + 1], 'swapping');
                updateStatus(`Swapping ${arr[j]} and ${arr[j + 1]}`, comparisonCount);

                // Perform the actual swap
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;

                // Re-render the array to show the swap
                renderArray(arr);
                // Re-highlight after render
                highlightBars([j, j + 1], 'swapping');

                await delay(animationSpeed);
            }
        }

        // Mark the last element as sorted
        markAsSorted([n - i - 1]);
        if (!swapped) break; // Optimization: if no swaps, array is sorted
    }

    // Mark all elements as sorted
    markAsSorted(Array.from({ length: n }, (_, i) => i));
    removeHighlights();
    updateStatus('Bubble Sort Complete!', comparisonCount);
}

// Insertion Sort with Animation - FIXED
async function insertionSortAnimated(arr) {
    const n = arr.length;
    comparisonCount = 0;

    // First element is already sorted
    markAsSorted([0]);

    for (let i = 1; i < n; i++) {
        if (!isAnimating) return;

        const key = arr[i];
        let j = i - 1;

        // Highlight the element being inserted
        highlightBars([i], 'comparing');
        updateStatus(`Inserting ${key} into sorted portion`, comparisonCount);
        await delay(animationSpeed);

        // Find the correct position and shift elements
        while (j >= 0 && arr[j] > key) {
            if (!isAnimating) return;

            comparisonCount++;
            highlightBars([j, j + 1], 'swapping');
            updateStatus(`Moving ${arr[j]} right to make space for ${key}`, comparisonCount);

            // Shift element to the right
            arr[j + 1] = arr[j];
            j--;

            // Re-render to show the shift
            renderArray(arr);
            // Re-highlight the moving elements
            if (j >= 0) highlightBars([j, j + 2], 'swapping');

            await delay(animationSpeed);
        }

        // Insert the key at the correct position
        arr[j + 1] = key;

        // Re-render to show final position
        renderArray(arr);

        // Mark the sorted portion
        markAsSorted(Array.from({ length: i + 1 }, (_, idx) => idx));
        updateStatus(`Placed ${key} in correct position`, comparisonCount);
        await delay(animationSpeed);
    }

    removeHighlights();
    updateStatus('Insertion Sort Complete!', comparisonCount);
}

// Merge Sort with Animation - FIXED
async function mergeSortAnimated(arr, left = 0, right = arr.length - 1) {
    if (!isAnimating) return;

    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);

    // Highlight the section being divided
    updateStatus(`Dividing: elements ${left} to ${right}`, comparisonCount);
    highlightBars(Array.from({ length: right - left + 1 }, (_, i) => left + i), 'comparing');
    await delay(animationSpeed);

    // Recursively sort both halves
    await mergeSortAnimated(arr, left, mid);
    await mergeSortAnimated(arr, mid + 1, right);

    // Merge the sorted halves
    await mergeAnimated(arr, left, mid, right);
}

async function mergeAnimated(arr, left, mid, right) {
    if (!isAnimating) return;

    // Create temporary arrays for left and right subarrays
    const leftArr = [];
    const rightArr = [];

    // Copy data to temp arrays
    for (let i = left; i <= mid; i++) {
        leftArr.push(arr[i]);
    }
    for (let i = mid + 1; i <= right; i++) {
        rightArr.push(arr[i]);
    }

    let i = 0, j = 0, k = left;

    updateStatus(`Merging subarrays of size ${leftArr.length} and ${rightArr.length}`, comparisonCount);

    // Merge the temp arrays back into arr[left..right]
    while (i < leftArr.length && j < rightArr.length) {
        if (!isAnimating) return;

        comparisonCount++;

        if (leftArr[i] <= rightArr[j]) {
            arr[k] = leftArr[i];
            updateStatus(`Taking ${leftArr[i]} from left subarray`, comparisonCount);
            i++;
        } else {
            arr[k] = rightArr[j];
            updateStatus(`Taking ${rightArr[j]} from right subarray`, comparisonCount);
            j++;
        }

        // Re-render and highlight the position being filled
        renderArray(arr);
        highlightBars([k], 'swapping');
        await delay(animationSpeed);
        k++;
    }

    // Copy remaining elements of leftArr[], if any
    while (i < leftArr.length) {
        if (!isAnimating) return;
        arr[k] = leftArr[i];
        renderArray(arr);
        highlightBars([k], 'swapping');
        updateStatus(`Adding remaining ${leftArr[i]} from left`, comparisonCount);
        await delay(animationSpeed);
        i++;
        k++;
    }

    // Copy remaining elements of rightArr[], if any
    while (j < rightArr.length) {
        if (!isAnimating) return;
        arr[k] = rightArr[j];
        renderArray(arr);
        highlightBars([k], 'swapping');
        updateStatus(`Adding remaining ${rightArr[j]} from right`, comparisonCount);
        await delay(animationSpeed);
        j++;
        k++;
    }

    // Mark merged section as sorted
    markAsSorted(Array.from({ length: right - left + 1 }, (_, idx) => left + idx));
}

// Quick Sort with Animation - FIXED
async function quickSortAnimated(arr, low = 0, high = arr.length - 1) {
    if (!isAnimating) return;

    if (low < high) {
        // Partition the array and get pivot index
        const pivotIndex = await partitionAnimated(arr, low, high);

        if (!isAnimating) return;

        // Recursively sort elements before and after partition
        await quickSortAnimated(arr, low, pivotIndex - 1);
        await quickSortAnimated(arr, pivotIndex + 1, high);
    }

    // If this is the initial call, mark everything as sorted
    if (low === 0 && high === arr.length - 1) {
        removeHighlights();
        markAsSorted(Array.from({ length: arr.length }, (_, i) => i));
        updateStatus('Quick Sort Complete!', comparisonCount);
    }
}

async function partitionAnimated(arr, low, high) {
    const pivot = arr[high]; // Choose last element as pivot
    let i = low - 1; // Index of smaller element

    updateStatus(`Partitioning with pivot ${pivot}`, comparisonCount);
    highlightBars([high], 'comparing');
    await delay(animationSpeed);

    for (let j = low; j < high; j++) {
        if (!isAnimating) return i + 1;

        comparisonCount++;
        highlightBars([j, high], 'comparing');
        updateStatus(`Comparing ${arr[j]} with pivot ${pivot}`, comparisonCount);
        await delay(animationSpeed);

        // If current element is smaller than or equal to pivot
        if (arr[j] <= pivot) {
            i++;
            if (i !== j) {
                // Swap elements
                highlightBars([i, j], 'swapping');
                updateStatus(`Swapping ${arr[i]} and ${arr[j]}`, comparisonCount);

                [arr[i], arr[j]] = [arr[j], arr[i]];

                // Re-render to show swap
                renderArray(arr);
                highlightBars([i, j], 'swapping');
                await delay(animationSpeed);
            }
        }
    }

    // Place pivot in correct position
    highlightBars([i + 1, high], 'swapping');
    updateStatus(`Placing pivot ${pivot} in correct position`, comparisonCount);

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];

    // Re-render to show final pivot placement
    renderArray(arr);
    markAsSorted([i + 1]);
    await delay(animationSpeed);

    return i + 1;
}

// Selection Sort with Animation
async function selectionSortAnimated(arr) {
    const n = arr.length;
    comparisonCount = 0;

    for (let i = 0; i < n - 1; i++) {
        if (!isAnimating) return;

        let minIdx = i;

        // Highlight current position
        highlightBars([i], 'comparing');
        updateStatus(`Finding minimum from position ${i}`, comparisonCount);
        await delay(animationSpeed);

        // Find minimum element in remaining unsorted array
        for (let j = i + 1; j < n; j++) {
            if (!isAnimating) return;

            comparisonCount++;
            highlightBars([minIdx, j], 'comparing');
            updateStatus(`Comparing ${arr[minIdx]} and ${arr[j]}`, comparisonCount);
            await delay(animationSpeed);

            if (arr[j] < arr[minIdx]) {
                minIdx = j;
                updateStatus(`New minimum found: ${arr[minIdx]}`, comparisonCount);
                await delay(animationSpeed / 2);
            }
        }

        // Swap the found minimum with first element
        if (minIdx !== i) {
            highlightBars([i, minIdx], 'swapping');
            updateStatus(`Swapping ${arr[i]} and ${arr[minIdx]}`, comparisonCount);

            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];

            // Re-render to show swap
            renderArray(arr);
            highlightBars([i, minIdx], 'swapping');
            await delay(animationSpeed);
        }

        // Mark current position as sorted
        markAsSorted([i]);
    }

    // Mark all elements as sorted
    markAsSorted(Array.from({ length: n }, (_, i) => i));
    removeHighlights();
    updateStatus('Selection Sort Complete!', comparisonCount);
}

// Heap Sort with Animation
async function heapSortAnimated(arr) {
    const n = arr.length;
    comparisonCount = 0;

    // Build max heap
    updateStatus('Building max heap...', comparisonCount);
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        if (!isAnimating) return;
        await heapifyAnimated(arr, n, i);
    }

    // Extract elements from heap one by one
    for (let i = n - 1; i > 0; i--) {
        if (!isAnimating) return;

        // Swap root (maximum) with last element
        highlightBars([0, i], 'swapping');
        updateStatus(`Moving max element ${arr[0]} to position ${i}`, comparisonCount);

        [arr[0], arr[i]] = [arr[i], arr[0]];

        // Re-render to show swap
        renderArray(arr);
        highlightBars([0, i], 'swapping');
        await delay(animationSpeed);

        // Mark the sorted element
        markAsSorted([i]);

        // Heapify the reduced heap
        await heapifyAnimated(arr, i, 0);
    }

    // Mark all elements as sorted
    markAsSorted(Array.from({ length: n }, (_, i) => i));
    removeHighlights();
    updateStatus('Heap Sort Complete!', comparisonCount);
}

async function heapifyAnimated(arr, n, i) {
    if (!isAnimating) return;

    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    // Highlight the node being heapified
    const nodesToHighlight = [i];
    if (left < n) nodesToHighlight.push(left);
    if (right < n) nodesToHighlight.push(right);

    highlightBars(nodesToHighlight, 'comparing');
    updateStatus(`Heapifying node at index ${i}`, comparisonCount);
    await delay(animationSpeed / 2);

    // Compare with left child
    if (left < n) {
        comparisonCount++;
        if (arr[left] > arr[largest]) {
            largest = left;
        }
    }

    // Compare with right child
    if (right < n) {
        comparisonCount++;
        if (arr[right] > arr[largest]) {
            largest = right;
        }
    }

    // If largest is not root, swap and continue heapifying
    if (largest !== i) {
        highlightBars([i, largest], 'swapping');
        updateStatus(`Swapping ${arr[i]} and ${arr[largest]} to maintain heap`, comparisonCount);

        [arr[i], arr[largest]] = [arr[largest], arr[i]];

        // Re-render to show swap
        renderArray(arr);
        highlightBars([i, largest], 'swapping');
        await delay(animationSpeed);

        // Recursively heapify the affected sub-tree
        await heapifyAnimated(arr, n, largest);
    }
}

// Counting Sort with Animation
async function countingSortAnimated(arr) {
    const n = arr.length;
    comparisonCount = 0;

    if (n === 0) return;

    // Find max value
    let max = arr[0];
    let min = arr[0];

    updateStatus('Finding min and max values...', comparisonCount);
    for (let i = 1; i < n; i++) {
        if (!isAnimating) return;
        highlightBars([i], 'comparing');
        await delay(animationSpeed / 4);

        if (arr[i] > max) max = arr[i];
        if (arr[i] < min) min = arr[i];
    }

    const range = max - min + 1;
    const count = new Array(range).fill(0);
    const output = new Array(n);

    // Count occurrences
    updateStatus('Counting occurrences of each element...', comparisonCount);
    for (let i = 0; i < n; i++) {
        if (!isAnimating) return;
        highlightBars([i], 'comparing');
        count[arr[i] - min]++;
        comparisonCount++;
        updateStatus(`Counting: element ${arr[i]} appears ${count[arr[i] - min]} time(s)`, comparisonCount);
        await delay(animationSpeed / 2);
    }

    // Store cumulative count
    updateStatus('Computing cumulative counts...', comparisonCount);
    for (let i = 1; i < count.length; i++) {
        count[i] += count[i - 1];
    }
    await delay(animationSpeed);

    // Build output array (going backwards for stability)
    updateStatus('Building sorted output array...', comparisonCount);
    for (let i = n - 1; i >= 0; i--) {
        if (!isAnimating) return;

        const element = arr[i];
        const position = count[element - min] - 1;
        output[position] = element;
        count[element - min]--;

        highlightBars([i], 'swapping');
        updateStatus(`Placing ${element} at position ${position}`, comparisonCount);
        await delay(animationSpeed / 2);
    }

    // Copy back to original array with animation
    updateStatus('Copying sorted elements back...', comparisonCount);
    for (let i = 0; i < n; i++) {
        if (!isAnimating) return;
        arr[i] = output[i];
        renderArray(arr);
        highlightBars([i], 'swapping');
        markAsSorted(Array.from({ length: i + 1 }, (_, idx) => idx));
        await delay(animationSpeed / 3);
    }

    removeHighlights();
    markAsSorted(Array.from({ length: n }, (_, i) => i));
    updateStatus('Counting Sort Complete!', comparisonCount);
}

// Shell Sort with Animation
async function shellSortAnimated(arr) {
    const n = arr.length;
    comparisonCount = 0;

    // Start with a big gap, reduce by half
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
        if (!isAnimating) return;

        updateStatus(`Shell Sort: Gap = ${gap}`, comparisonCount);
        await delay(animationSpeed);

        // Perform gapped insertion sort
        for (let i = gap; i < n; i++) {
            if (!isAnimating) return;

            const temp = arr[i];
            let j = i;

            // Highlight current element being inserted
            highlightBars([i], 'comparing');
            updateStatus(`Gap ${gap}: Inserting element ${temp} at index ${i}`, comparisonCount);
            await delay(animationSpeed);

            // Shift elements until correct position found
            while (j >= gap && arr[j - gap] > temp) {
                if (!isAnimating) return;

                comparisonCount++;
                highlightBars([j, j - gap], 'swapping');
                updateStatus(`Gap ${gap}: Moving ${arr[j - gap]} from position ${j - gap} to ${j}`, comparisonCount);

                arr[j] = arr[j - gap];
                renderArray(arr);
                highlightBars([j, j - gap], 'swapping');
                await delay(animationSpeed);

                j -= gap;
            }

            // Place temp at correct position
            if (j !== i) {
                arr[j] = temp;
                renderArray(arr);
                highlightBars([j], 'comparing');
                updateStatus(`Gap ${gap}: Placed ${temp} at position ${j}`, comparisonCount);
                await delay(animationSpeed);
            }

            // Count the final comparison when loop exits
            if (j >= gap) {
                comparisonCount++;
            }
        }
    }

    // Mark all elements as sorted
    markAsSorted(Array.from({ length: n }, (_, i) => i));
    removeHighlights();
    updateStatus('Shell Sort Complete!', comparisonCount);
}

// ===== MAIN SORTING FUNCTION =====
async function startSorting() {
    if (isAnimating) return;

    isAnimating = true;
    comparisonCount = 0;

    // Update UI
    visualizeBtn.disabled = true;
    resetBtn.disabled = false;
    visualizeBtn.textContent = '⏸️ Sorting...';

    // Create a copy of the array to sort
    const arrayToSort = [...currentArray];

    try {
        // Remove any existing highlights and sorted marks
        removeHighlights();
        Array.from(arrayContainer.children).forEach(bar => {
            bar.classList.remove('sorted');
        });

        // Run the selected algorithm
        switch (currentAlgorithm) {
            case 'bubble':
                await bubbleSortAnimated(arrayToSort);
                break;
            case 'insertion':
                await insertionSortAnimated(arrayToSort);
                break;
            case 'selection':
                await selectionSortAnimated(arrayToSort);
                break;
            case 'merge':
                comparisonCount = 0;
                await mergeSortAnimated(arrayToSort);
                if (isAnimating) {
                    removeHighlights();
                    markAsSorted(Array.from({ length: arrayToSort.length }, (_, i) => i));
                    updateStatus('Merge Sort Complete!', comparisonCount);
                }
                break;
            case 'quick':
                await quickSortAnimated(arrayToSort);
                break;
            case 'heap':
                await heapSortAnimated(arrayToSort);
                break;
            case 'counting':
                await countingSortAnimated(arrayToSort);
                break;
            case 'shell':
                await shellSortAnimated(arrayToSort);
                break;
        }

        // Update the current array with sorted version
        currentArray = arrayToSort;

    } catch (error) {
        console.error('Sorting error:', error);
        updateStatus('Sorting stopped due to error', comparisonCount);
    }

    // Reset UI
    isAnimating = false;
    visualizeBtn.disabled = false;
    visualizeBtn.textContent = '🎬 Visualize';
}

// ===== EVENT LISTENERS =====

// Speed selection
if (speedSelect) {
    speedSelect.addEventListener('change', (e) => {
        animationSpeed = parseInt(e.target.value);
    });
}

// Theme toggle
if (themeSwitch) {
    themeSwitch.addEventListener('change', () => {
        const theme = themeSwitch.checked ? 'dark' : 'light';
        document.body.setAttribute('data-theme', theme);
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            console.log('localStorage not available');
        }
    });
}

// Array size slider
arraySizeSlider.addEventListener('input', (e) => {
    sizeDisplay.textContent = e.target.value;
});

// Algorithm/Language selection
algorithmSelect.addEventListener('change', updateCodeAndExplanations);
languageSelect.addEventListener('change', updateCodeAndExplanations);

// Control buttons
visualizeBtn.addEventListener('click', startSorting);

resetBtn.addEventListener('click', () => {
    isAnimating = false;
    removeHighlights();

    // Remove sorted class from all bars
    Array.from(arrayContainer.children).forEach(bar => {
        bar.classList.remove('sorted');
    });

    comparisonCount = 0;
    updateStatus('Ready to sort', 0);
    visualizeBtn.disabled = false;
    visualizeBtn.textContent = '🎬 Visualize';
    renderArray();
});

randomizeBtn.addEventListener('click', () => {
    if (isAnimating) {
        isAnimating = false;
        visualizeBtn.disabled = false;
        visualizeBtn.textContent = '🎬 Visualize';
    }

    const size = parseInt(arraySizeSlider.value);
    currentArray = generateRandomArray(size);
    removeHighlights();

    // Remove sorted class from all bars
    Array.from(arrayContainer.children).forEach(bar => {
        bar.classList.remove('sorted');
    });

    renderArray();
    comparisonCount = 0;
    updateStatus('New array generated', 0);
});

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Set initial theme
    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem('theme') || 'light';
    } catch (e) {
        console.log('localStorage not available');
    }

    if (themeSwitch) {
        themeSwitch.checked = savedTheme === 'dark';
    }
    document.body.setAttribute('data-theme', savedTheme);

    // Generate initial array
    const initialSize = parseInt(arraySizeSlider.value);
    currentArray = generateRandomArray(initialSize);
    renderArray();

    // Update initial code and explanations
    updateCodeAndExplanations();

    // Initial status
    updateStatus('Ready to sort', 0);

    // Add smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        renderArray();
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Only respond to keys if not typing in an input
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

        if (e.key === ' ' && !isAnimating) {
            e.preventDefault();
            startSorting();
        } else if (e.key === 'Escape' && isAnimating) {
            isAnimating = false;
            visualizeBtn.disabled = false;
            visualizeBtn.textContent = '🎬 Visualize';
            updateStatus('Sorting cancelled', comparisonCount);
        } else if (e.key.toLowerCase() === 'r' && !isAnimating) {
            randomizeBtn.click();
        }
    });

    console.log('🎉 Visual Sorting for Beginners loaded successfully!');
    console.log('💡 Keyboard shortcuts:');
    console.log('   - Space: Start sorting');
    console.log('   - Escape: Stop sorting');
    console.log('   - R: Generate new random array');
});

// ===== ADDITIONAL HELPER FUNCTIONS FOR BETTER VISUAL EXPERIENCE =====

// Function to create smooth animation for swaps
async function animateSwap(index1, index2, arr) {
    if (!isAnimating) return;

    const bars = arrayContainer.children;
    if (bars[index1] && bars[index2]) {
        // Add swapping class for visual effect
        bars[index1].classList.add('swapping');
        bars[index2].classList.add('swapping');

        await delay(animationSpeed / 2);

        // Perform the actual swap in array
        [arr[index1], arr[index2]] = [arr[index2], arr[index1]];

        // Re-render to show the swap
        renderArray(arr);

        // Re-add the swapping class after render
        const newBars = arrayContainer.children;
        if (newBars[index1] && newBars[index2]) {
            newBars[index1].classList.add('swapping');
            newBars[index2].classList.add('swapping');
        }

        await delay(animationSpeed / 2);
    }
}

// Function to highlight range of elements
function highlightRange(startIndex, endIndex, className) {
    const bars = arrayContainer.children;
    for (let i = startIndex; i <= endIndex && i < bars.length; i++) {
        if (bars[i]) {
            bars[i].classList.add(className);
        }
    }
}

// Function to check if array is sorted (for optimization)
function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }
    return true;
}

// Enhanced bubble sort with early termination
async function optimizedBubbleSortAnimated(arr) {
    const n = arr.length;
    comparisonCount = 0;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (!isAnimating) return;

            // Show comparison
            highlightBars([j, j + 1], 'comparing');
            updateStatus(`Pass ${i + 1}: Comparing ${arr[j]} and ${arr[j + 1]}`, ++comparisonCount);
            await delay(animationSpeed);

            if (arr[j] > arr[j + 1]) {
                // Show swap
                highlightBars([j, j + 1], 'swapping');
                updateStatus(`Pass ${i + 1}: Swapping ${arr[j]} and ${arr[j + 1]}`, comparisonCount);

                // Use the smooth swap animation
                await animateSwap(j, j + 1, arr);
                swapped = true;
            }
        }

        // Mark the last element of this pass as sorted
        markAsSorted([n - i - 1]);

        // Early termination if no swaps occurred
        if (!swapped) {
            updateStatus(`Array is already sorted! Early termination after ${i + 1} passes`, comparisonCount);
            markAsSorted(Array.from({ length: n }, (_, idx) => idx));
            break;
        }
    }

    removeHighlights();
    if (!isSorted(arr)) {
        markAsSorted(Array.from({ length: n }, (_, i) => i));
    }
    updateStatus('Bubble Sort Complete!', comparisonCount);
}
