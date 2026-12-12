
const str = "programming";

for (let i = 0; i < str.length; i++) {
    let count = 1;

    if (str.indexOf(str[i]) !== i) {
        continue;
    }

    for (let j = i + 1; j < str.length; j++) {
        if (str[i] === str[j]) {
            count++;
        }
    }

    if (count > 1) {
        console.log(`${str[i]} = ${count}`);
    }
}
