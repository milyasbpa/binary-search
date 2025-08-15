/**
 * Utility functions for the binary search project
 */

export function generateSortedArray(size: number, start: number = 1, step: number = 2): number[] {
  return Array.from({ length: size }, (_, i) => start + i * step);
}

export function generateLargeSortedArray(size: number): number[] {
  return Array.from({ length: size }, (_, i) => (i + 1) * 10);
}

export function performBenchmark(searchFunction: (arr: number[], target: number) => number, arr: number[], target: number, label: string): void {
  console.log(`\n🚀 BENCHMARK: ${label}`);
  console.log(`📊 Array size: ${arr.length} elements`);
  
  const startTime = performance.now();
  const result = searchFunction(arr, target);
  const endTime = performance.now();
  
  const executionTime = endTime - startTime;
  console.log(`⏱️  Total execution time: ${executionTime.toFixed(6)} ms`);
  console.log(`🎯 Result: ${result !== -1 ? `Found at index ${result}` : 'Not found'}`);
}

export function printSearchResult(arr: number[], target: number, index: number): void {
  const arraySize = arr.length;
  const theoreticalMaxIterations = Math.ceil(Math.log2(arraySize));
  
  console.log('='.repeat(60));
  console.log('📋 RINGKASAN HASIL PENCARIAN & PERFORMANCE ANALYSIS');
  console.log('='.repeat(60));
  console.log(`🎯 Target yang dicari: ${target}`);
  console.log(`📊 Array: [${arr.join(', ')}]`);
  console.log(`📏 Ukuran array: ${arraySize} elemen`);
  
  if (index !== -1) {
    console.log(`✅ BERHASIL! Target ${target} ditemukan di index ${index}`);
    console.log(`🔢 Nilai di index ${index}: ${arr[index]}`);
  } else {
    console.log(`❌ GAGAL! Target ${target} tidak ditemukan dalam array`);
  }
  
  console.log('\n📈 BIG O NOTATION & COMPLEXITY ANALYSIS:');
  console.log(`   • Kompleksitas Waktu: O(log n) = O(log₂ ${arraySize})`);
  console.log(`   • Maksimal iterasi teoritis: ${theoreticalMaxIterations}`);
  console.log(`   • Kompleksitas Ruang: O(1) - Constant Space`);
  console.log(`   • Algorithm Type: Divide and Conquer`);
  
  console.log('\n⚡ PERFORMANCE COMPARISON:');
  console.log(`   • Linear Search: O(n) = ${arraySize} iterasi maksimal`);
  console.log(`   • Binary Search: O(log n) = ${theoreticalMaxIterations} iterasi maksimal`);
  console.log(`   • Speedup: ${(arraySize / theoreticalMaxIterations).toFixed(1)}x lebih cepat dari linear search`);
  
  // Calculate efficiency for different array sizes
  const sizes = [10, 100, 1000, 10000, 100000, 1000000];
  console.log('\n📊 SCALABILITY ANALYSIS:');
  console.log('   Array Size    | Linear O(n) | Binary O(log n) | Speedup');
  console.log('   --------------|-------------|-----------------|--------');
  sizes.forEach(size => {
    const linearOps = size;
    const binaryOps = Math.ceil(Math.log2(size));
    const speedup = (linearOps / binaryOps).toFixed(0);
    console.log(`   ${size.toString().padStart(12)} |  ${linearOps.toString().padStart(10)} |      ${binaryOps.toString().padStart(10)} |   ${speedup.padStart(4)}x`);
  });
  
  console.log('='.repeat(60));
  console.log(''); // Empty line for spacing
}
