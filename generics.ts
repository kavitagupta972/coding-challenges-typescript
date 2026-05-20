//  array of object , key is a string
// return object which has that key

function findObject<T>(arr : T[], key extends keyof T) : T | undefined {
   
    var result = arr.find(obj =>
    {
         let keys = Object.keys(obj);
         let isAvailable =  keys.find((k) => {
             if(k=== key) return true;
         })
         if(isAvailable) return obj;
    })
   
    return result;
}

console.log(findObject([{'id' : '1'},{'name' : 'XYZ'}], 'name1'));










// // RequireAtLeastOne<T, Keys> — a TypeScript utility type where at least one of the specified Keys must be present in the object.
//  type RequireAtLeastOne<T, Keys >
 
// type SearchParams = RequireAtLeastOne<{ country?: string; region?: string; crop?: string },'country' | 'region'>

// const a: SearchParams = { country: 'DE' } // valid

// const b: SearchParams = { region: 'EU', crop: 'Wheat' } // valid
// const c: SearchParams = { crop: 'Wheat' } // ERROR — country or region required