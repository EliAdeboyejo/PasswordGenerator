//Pick all the elements from the html
    let PasswordSuggestor = document.getElementById(`PasswordSuggester`);
    let clipBoard = document.getElementById(`clipboard`);
    let value = document.getElementById(`value`);
    let reset = document.getElementById(`button-value`);
    let inputRange = document.getElementById(`range`);
    let checkbox1 = document.getElementById(`checkbox1`);
    let checkbox2 = document.getElementById(`checkbox2`);
    let checkbox3 = document.getElementById(`checkbox3`);
    let checkbox4 = document.getElementById(`checkbox4`);
    let generate = document.getElementById(`generate`);

    // Range Value
    inputRange.addEventListener(`input`, function() {
        value.textContent = inputRange.value
    });

    let UpperCase = [`A`, `B`, `C`, `D`, `E`, `F`, `G`, `H`, `I`, `J`, `K`, `L`, `M`, `N`, `O`, `P`, `Q`,`R`, `S`, `T`, `U`, `V`, `W`, `X`, `Y`, `Z`];
    let RandomUpperCase = UpperCase[Math.floor(Math.random() * UpperCase.length)];

    let LowerCase = [`a`, `b`, `c`, `d`, `e`, `f`, `g`, `h`, `i`, `j`, `k`, `l`, `m`, `n`, `o`, `p`, `q`, `r`, `s`, `t`, `u`, `v`, `w`, `x`, `y`, `z`];
    let RandomLowerCase = LowerCase[Math.floor(Math.random() * LowerCase.length)];

    let Symobols = [`!`, `@`, `#`, `$`, `%`, `^`, `&`, `*`, `=`, `+`, `-`];
    let RandomSymbols = Symobols[Math.floor(Math.random() * Symobols.length)];

    let RandomNumbers = Math.floor(Math.random() * 10);

    let Random = [RandomUpperCase, RandomLowerCase, RandomSymbols, RandomNumbers];
    
    let Random2 = [RandomUpperCase, RandomLowerCase, RandomSymbols];
    let RandomPick2 = Random2[Math.floor(Math.random() * Random2.length)];

    let Random3 = [RandomUpperCase, RandomLowerCase];
    let RandomPick3 = Random3[Math.floor(Math.random() * Random3.length)];

    let Random5 = [RandomUpperCase, RandomSymbols];
    let RandomPick5 = Random5[Math.floor(Math.random() * Random5.length)];

    let Random6 = [RandomUpperCase, RandomNumbers];
    let RandomPick6 = Random6[Math.floor(Math.random() * Random6.length)];

    let Random7 = [RandomLowerCase, RandomSymbols];
    let RandomPick7 = Random7[Math.floor(Math.random() * Random7.length)];

    let Random8 = [RandomLowerCase, RandomNumbers];
    let RandomPick8 = Random8[Math.floor(Math.random() * Random8.length)];

    let Random9 = [RandomLowerCase, RandomSymbols, RandomNumbers];
    let RandomPick9 = Random9[Math.floor(Math.random() * Random9.length)];

    let Random10 = [RandomUpperCase, RandomSymbols, RandomNumbers]
    let RandomPick10 = Random10[Math.floor(Math.random() * Random10.length)];

    let RandomItems = Random[Math.floor(Math.floor(Math.random() * Random.length))]
    let RandomItems2 = Random[Math.floor(Math.floor(Math.random() * Random.length))]
    let RandomItems3 = Random[Math.floor(Math.floor(Math.random() * Random.length))]
    let RandomItems4 = Random[Math.floor(Math.floor(Math.random() * Random.length))]

generate.addEventListener(`click`, function () {
     if (value.textContent == `1`) {
        if (checkbox1.checked) {
            PasswordSuggestor.textContent = RandomUpperCase;
        } else if (checkbox2.checked) {
            PasswordSuggestor.textContent = RandomLowerCase;
        } else if (checkbox3.checked) {
            PasswordSuggestor.textContent = RandomSymbols;
        } else if (checkbox4.checked) {
            PasswordSuggestor.textContent = RandomNumbers;
        }
    } else if (value.textContent == `2`) {
        if (checkbox1.checked && checkbox2.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase;
        } else if (checkbox1.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols;
        } else if (checkbox1.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers;
        } else if (checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols;
        } else if (checkbox2.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomNumbers;
        } else if (checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomSymbols + Number;
        }
    } else if (value.textContent == `3`) {
        if (checkbox1.checked && checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols;
        } else if (checkbox1.checked && checkbox2.checkbox2 && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomNumbers;
        } else if (checkbox1.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomNumbers;
        } else if (checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomNumbers;
        } 
    } else if (value.textContent == `4`) {
        if (checkbox1.checked && checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomNumbers
        } else if(checkbox1.checked && checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomPick2
        } else if(checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomNumbers + RandomPick9
        } else if(checkbox1.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomNumbers + RandomPick10
        } else if(checkbox1.checked && checkbox2.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomPick3 + RandomPick3
        } else if(checkbox1.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomPick5 + RandomPick5
        } else if(checkbox1.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick6 + RandomPick6
        } else if(checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomPick7 + RandomPick7
        } else if(checkbox2.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick8 + RandomPick8
        }
    } else if (value.textContent == `5`) {
        if (checkbox1.checked && checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomNumbers + RandomItems
        } else if(checkbox1.checked && checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomPick2 + RandomPick2
        } else if(checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomNumbers + RandomPick9 + RandomPick9
        } else if(checkbox1.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomNumbers + RandomPick10 + RandomPick10
        } else if(checkbox1.checked && checkbox2.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomPick3 + RandomPick3 + RandomPick3
        } else if(checkbox1.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomPick5 + RandomPick5 + RandomPick5
        } else if(checkbox1.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick6 + RandomPick6 + RandomPick6
        } else if(checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomPick7 + RandomPick7 + RandomPick7
        } else if(checkbox2.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick8 + RandomPick8 + RandomPick8
        }
    } else if (value.textContent == `6`) {
        if (checkbox1.checked && checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomNumbers + RandomItems + RandomItems2
        } else if(checkbox1.checked && checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomPick2 + RandomPick2 + RandomPick2
        } else if(checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomNumbers + RandomPick9 + RandomPick9 + RandomPick9
        } else if(checkbox1.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomNumbers + RandomPick10 + RandomPick10 + RandomPick10
        } else if(checkbox1.checked && checkbox2.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomPick3 + RandomPick3 + RandomPick3 + RandomPick3
        } else if(checkbox1.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomPick5 + RandomPick5 + RandomPick5 + RandomPick5
        } else if(checkbox1.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick6 + RandomPick6 + RandomPick6 + RandomPick6
        } else if(checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomPick7 + RandomPick7 + RandomPick7 + RandomPick7
        } else if(checkbox2.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick8 + RandomPick8 + RandomPick8 + RandomPick8
        }
    } else if (value.textContent == `7`) {
        if (checkbox1.checked && checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomNumbers + RandomItems + RandomItems2 + RandomItems3
        } else if(checkbox1.checked && checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomPick2 + RandomPick2 + RandomPick2 + RandomPick2
        } else if(checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomNumbers + RandomPick9 + RandomPick9 + RandomPick9 + RandomPick9
        } else if(checkbox1.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomNumbers + RandomPick10 + RandomPick10 + RandomPick10 + RandomPick10
        } else if(checkbox1.checked && checkbox2.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomPick3 + RandomPick3 + RandomPick3 + RandomPick3 + RandomPick3
        } else if(checkbox1.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomPick5 + RandomPick5 + RandomPick5 + RandomPick5 + RandomPick5
        } else if(checkbox1.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick6 + RandomPick6 + RandomPick6 + RandomPick6 + RandomPick6
        } else if(checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomPick7 + RandomPick7 + RandomPick7 + RandomPick7 + RandomPick7
        } else if(checkbox2.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick8 + RandomPick8 + RandomPick8 + RandomPick8 + RandomPick8
        } 
    } else if (value.textContent == `8`) {
        if (checkbox1.checked && checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomNumbers + RandomItems + RandomItems2 + RandomItems3 + RandomItems4
        } else if(checkbox1.checked && checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomSymbols + RandomPick2 + RandomPick2 + RandomPick2 + RandomPick2 + RandomPick2
        } else if(checkbox2.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomNumbers + RandomPick9 + RandomPick9 + RandomPick9 + RandomPick9 + RandomPick9
        } else if(checkbox1.checked && checkbox3.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomNumbers + RandomPick10 + RandomPick10 + RandomPick10 + RandomPick10 + RandomPick10
        } else if(checkbox1.checked && checkbox2.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomLowerCase + RandomPick3 + RandomPick3 + RandomPick3 + RandomPick3 + RandomPick3 + RandomPick3
        } else if(checkbox1.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomSymbols + RandomPick5 + RandomPick5 + RandomPick5 + RandomPick5 + RandomPick5 + RandomPick5
        } else if(checkbox1.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick6 + RandomPick6 + RandomPick6 + RandomPick6 + RandomPick6 + RandomPick6
        } else if(checkbox2.checked && checkbox3.checked) {
            PasswordSuggestor.textContent = RandomLowerCase + RandomSymbols + RandomPick7 + RandomPick7 + RandomPick7 + RandomPick7 + RandomPick7 + RandomPick7
        } else if(checkbox2.checked && checkbox4.checked) {
            PasswordSuggestor.textContent = RandomUpperCase + RandomNumbers + RandomPick8 + RandomPick8 + RandomPick8 + RandomPick8 + RandomPick8 + RandomPick8
        } 
}
}
)
   
