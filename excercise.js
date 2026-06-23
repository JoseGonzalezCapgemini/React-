function sumar(...numeros) {
  return numeros.reduce((acc, n) => acc + n, 0);
}

console.log(sumar(1, 2, 3, 4)); // 10