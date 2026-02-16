function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let current = arr[i]; // Element to insert
    let j = i - 1;

    // Shift elements greater than current to the right
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }

    // Insert current in correct position
    arr[j + 1] = current;
  }

  return arr;
}

// Example usage
let numbers = [5, 3, 8, 4, 2];
console.log(insertionSort(numbers));
