function leapYear(year){
    if(year % 4 == 0){
        if(year % 100 == 0){
            if(year % 400 == 0){
                return "leap year";
            }else{
                return "not a leap year";  // 4 and 100 but not 400 then not leap
            }
        }else{
            return "leap year";    // very important : 4 and 100 then leap
        }
    }else{
        return "Not a leap year";
    }
}

console.log(leapYear(2004));