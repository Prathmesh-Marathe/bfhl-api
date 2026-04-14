const express = require('express');
const app = express();

app.use(express.json());

const PORT = 8080;

app.get('/bfhl', (req, res) => {
    res.json({operation_code: 1});
});

app.post('/bfhl', (req, res) => {
    let data = req.body.data;

    const regex = /[^a-zA-Z0-9\s]/;

    let numbers = [], alphabets = [], special_characters = [];
    let highest = "";

    for (let item of data) {
        if (/^\d+$/.test(item)) {
            numbers.push(item);
        } 
        
        else if (/^[a-zA-Z]+$/.test(item)) {
            alphabets.push(item);

            // Compare in uppercase to avoid ASCII issues
            if (item.toUpperCase() > highest) {
                highest = item.toUpperCase();
            }
        } 
        
        else if (regex.test(item)) {
            special_characters.push(item);
        }
    }

    let response = {
        is_success: true,
        user_id: "123B1B186",
        email: "prathmesh.marathe23@pccoepune.org",
        roll_number: "123B1B186",
        numbers: numbers,
        alphabets: alphabets,
        special_characters: special_characters,
        highest_alphabet: highest ? [highest] : []
    };

    res.json(response);
});

// app.post('/bfhl', (req, res) => {
//     const data = req.body.data;
//     let numbers = [], alphabets = [], highest_alphabet = "";

//     for(let item of data) {
//         if(/^\d+$/.test(item)) {
//             numbers.push(item);
//         } else if(/^[a-zA-Z]+$/.test(item)) {
//             alphabets.push(item);
//             if(item.length == 1 && item.toUpperCase() > highest_alphabet)
//                 highest_alphabet = item.toUpperCase();
//         }
//     }

//     let response = {
//         "numbers":numbers,
//         "alphabets": alphabets,
//         "highest_alphabet": highest_alphabet
//     }
//     res.send(response);
// });

// app.post('/bfhl', (req, res) => {
//     let data = req.body.data;
//     let sum = 0;

//     for(let item of data) {
//         if(/^\d+$/.test(item)) {
//             sum += parseInt(item);
//         }
//     }

//     res.send({sum});
// });

// app.post('/bfhl', (req, res) => {
//     let data = req.body.data;
//     let alphabets = [], numbers = [], most_frequent ="";
//     let freq = {
        
//     };

//     for(let item of data) {
//         if(/^[0-9a-zA-Z]+$/.test(item)) {
//             if(!freq[item])
//                 freq[item] = 0;
//             freq[item]++;

//             if(/^\d+$/.test(item)) {
//                 numbers.push(item);
//             } else {
//                 alphabets.push(item);
//             }
//         }
//     }

//     let maxFreq = 0;
//     for(let item in freq) {
//         if(freq[item] > maxFreq) {
//             maxFreq = freq[item];
//             most_frequent = item;
//         }
//     }

//     let response = {
//         "alphabets": alphabets,
//         "numbers": numbers,
//         "most_frequent": most_frequent
//     }

//     res.send(response);
// });

// app.post('/bfhl', (req, res) => {
//     let data = req.body.data;
//     let even = [], odd = [];

//     for(let item of data) {
//         if(/^\d+$/.test(item)) {
//             if(parseInt(item) % 2 == 0) {
//                 even.push(item);
//             } else {
//                 odd.push(item);
//             }
//         }
//     }

//     res.send({even, odd});
// });

// app.post('/bfhl', (req, res) => {
//     try {
//         let data = req.body.data;
//         let concat_string = "";

//         for(let item of data) {
//             if(/^[a-zA-Z]$/.test(item)) {
//                 if(concat_string.length % 2 == 0) {
//                     concat_string += item.toLowerCase();
//                 } else {
//                     concat_string += item.toUpperCase();
//                 }
//             }
//         }

//         res.send({concat_string});
//     } catch(err) {
//         console.log(err);
//         res.status(500).json({
//             error: "Internal Server Error"
//         });
//     };
// });

app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`);
});