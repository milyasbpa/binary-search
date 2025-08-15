/**
 * Binary Search Implementation
 */

import { generateSortedArray, generateLargeSortedArray, printSearchResult, performBenchmark } from './utils';

function binarySearch(arr: number[], target: number): number {
  const startTime = performance.now(); // Start timer
  let left = 0;
  let right = arr.length - 1;
  let iteration = 1;
  const arraySize = arr.length;

  console.log(`\n🔍 Memulai Binary Search untuk mencari: ${target}`);
  console.log(`📊 Array: [${arr.join(', ')}]`);
  console.log(`📏 Range awal: left=${left}, right=${right}`);
  console.log(`⚡ Ukuran array: ${arraySize} elemen`);
  console.log(`📈 Kompleksitas waktu: O(log n) = O(log ${arraySize}) ≈ ${Math.ceil(Math.log2(arraySize))} iterasi maksimal\n`);

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const midValue = arr[mid];
    
    console.log(`--- Iterasi ${iteration} ---`);
    console.log(`🎯 left=${left}, right=${right}, mid=${mid}`);
    console.log(`🔢 Nilai tengah (arr[${mid}]) = ${midValue}`);
    console.log(`🆚 Membandingkan ${midValue} dengan target ${target}`);
    
    if (midValue === target) {
      const endTime = performance.now();
      const executionTime = (endTime - startTime).toFixed(6);
      const theoreticalMax = Math.ceil(Math.log2(arraySize));
      
      console.log(`✅ KETEMU! Target ${target} ditemukan di index ${mid}`);
      console.log(`🏁 Pencarian selesai dalam ${iteration} iterasi`);
      console.log(`⏱️  Waktu eksekusi: ${executionTime} ms (${(parseFloat(executionTime) / 1000).toFixed(9)} detik)`);
      console.log(`📊 Performance Analysis:`);
      console.log(`   • Iterasi aktual: ${iteration}`);
      console.log(`   • Iterasi teoritis maksimal: ${theoreticalMax}`);
      console.log(`   • Efisiensi: ${((theoreticalMax - iteration + 1) / theoreticalMax * 100).toFixed(1)}% lebih cepat dari worst case`);
      console.log(`   • Big O: O(log n) dimana n = ${arraySize}`);
      console.log(`   • Kompleksitas ruang: O(1) - constant space\n`);
      return mid;
    } else if (midValue !== undefined && midValue < target) {
      console.log(`⬆️  ${midValue} < ${target}, mencari di separuh KANAN`);
      console.log(`📍 Update: left = ${mid + 1} (mid + 1)`);
      left = mid + 1;
    } else {
      console.log(`⬇️  ${midValue} > ${target}, mencari di separuh KIRI`);
      console.log(`📍 Update: right = ${mid - 1} (mid - 1)`);
      right = mid - 1;
    }
    
    console.log(`🔄 Range baru: left=${left}, right=${right}\n`);
    iteration++;
  }
  
  const endTime = performance.now();
  const executionTime = (endTime - startTime).toFixed(6);
  const theoreticalMax = Math.ceil(Math.log2(arraySize));
  
  console.log(`❌ Target ${target} TIDAK DITEMUKAN setelah ${iteration - 1} iterasi`);
  console.log(`🔚 left (${left}) > right (${right}), pencarian berhenti`);
  console.log(`⏱️  Waktu eksekusi: ${executionTime} ms (${(parseFloat(executionTime) / 1000).toFixed(9)} detik)`);
  console.log(`📊 Performance Analysis:`);
  console.log(`   • Iterasi aktual: ${iteration - 1}`);
  console.log(`   • Iterasi teoritis maksimal: ${theoreticalMax}`);
  console.log(`   • Worst case tercapai: ${iteration - 1 === theoreticalMax ? 'Ya' : 'Tidak'}`);
  console.log(`   • Big O: O(log n) dimana n = ${arraySize}`);
  console.log(`   • Kompleksitas ruang: O(1) - constant space\n`);
  return -1; // Element not found
}

function main(): void {
  console.log('🚀 Node.js TypeScript with Hot Reload is running!');
  console.log('📝 Testing binary search with performance analysis...\n');
  
  // Example 1: Small array with detailed logging
  console.log('🧪 TEST CASE 1: Small Array (Detailed Process)');
  const sortedArray1 = generateSortedArray(10, 1, 2);
  const target1 = 7;
  const result1 = binarySearch(sortedArray1, target1);
  printSearchResult(sortedArray1, target1, result1);
  
  // Example 2: Medium array - target not found
  console.log('🧪 TEST CASE 2: Medium Array (Target Not Found)');
  const sortedArray2 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const target2 = 45;
  const result2 = binarySearch(sortedArray2, target2);
  printSearchResult(sortedArray2, target2, result2);
  
  // Example 3: Larger array for performance testing
  console.log('🧪 TEST CASE 3: Large Array (Performance Focus)');
  const largeArray = generateLargeSortedArray(1000);
  const target3 = 5000;  // This should be found at index 499
  
  console.log(`\n🔍 Mencari ${target3} dalam array dengan ${largeArray.length} elemen...`);
  console.log(`📊 Array range: [${largeArray[0]}, ${largeArray[1]}, ${largeArray[2]}, ..., ${largeArray[largeArray.length-3]}, ${largeArray[largeArray.length-2]}, ${largeArray[largeArray.length-1]}]`);
  
  const result3 = binarySearch(largeArray, target3);
  printSearchResult([largeArray[0], '...', largeArray[largeArray.length-1]] as any, target3, result3);
  
  // Benchmark comparison
  console.log('⚡ PERFORMANCE BENCHMARK COMPARISON:');
  console.log('='.repeat(60));
  
  // Silent binary search for benchmark
  function binarySearchSilent(arr: number[], target: number): number {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const midValue = arr[mid];
      
      if (midValue === target) return mid;
      else if (midValue !== undefined && midValue < target) left = mid + 1;
      else right = mid - 1;
    }
    return -1;
  }
  
  // Test different array sizes
  const testSizes = [100, 1000, 10000];
  testSizes.forEach(size => {
    const testArray = generateLargeSortedArray(size);
    const testTarget = size * 5; // Middle-ish element
    performBenchmark(binarySearchSilent, testArray, testTarget, `Array size ${size}`);
  });
}

// Run the main function
main();

export { binarySearch };
