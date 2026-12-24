const num = [10, 20, 30, 40, 50]

for (let i in num) {
    console.log(i)
}
for (let i = 0; i < num.length; i++) {
    console.log(i)
}

for (let i = 0; i < num.length; i++) {
    console.log(num[i])
}
for (let i of num) {
    console.log(i)
}
