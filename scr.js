console.log("Задача: 1");


let books = [
    { id: 1, title: 'JavaScript для начинающих', pages: 300, genre: 'programming', rating: 4.5 },
    { id: 2, title: 'Властелин колец', pages: 1200, genre: 'fantasy', rating: 4.9 },
    { id: 3, title: 'CSS Глубокое погружение', pages: 500, genre: 'programming', rating: 4.3 },
    { id: 4, title: 'Гарри Поттер', pages: 800, genre: 'fantasy', rating: 4.8 },
    { id: 5, title: 'Алгоритмы на JavaScript', pages: 600, genre: 'programming', rating: 4.7 }
]
let booksFiltr = books.filter((item) => item.genre == 'programming');
console.log(booksFiltr);

const sortPages = books.sort((a, b) => a.pages - b.pages);
console.log(sortPages);

const MapBooks = books.map((item, i) => {
    return {
        id: `Id - ${i}` + ", info: Книга " + item.title + " имеет " + item.pages + " страниц и рейтинг " + item.rating
    };
});
console.log(MapBooks);


console.log("Задача: 2");


let clothes = [
    { id: 1, name: 'Футболка', price: 20, size: 'M', color: 'white' },
    { id: 2, name: 'Куртка', price: 150, size: 'L', color: 'black' },
    { id: 3, name: 'Штаны', price: 60, size: 'S', color: 'gray' },
    { id: 4, name: 'Кроссовки', price: 120, size: 'M', color: 'white' },
    { id: 5, name: 'Шапка', price: 15, size: 'S', color: 'black' }
]

const FlitrClothes = clothes.filter((item) => item.color == 'white');
console.log(FlitrClothes);


const priceSor = clothes.sort((a, b) => b.price - a.price);
console.log(priceSor);


const ClothesMap = clothes.map((item, i) => {
    return {
        id: i + 1,
        description: `Товар: ${item.name}, Цена:$ ${item.price}`,
        short: `${item.color} - ${item.size}`,

    };
});
console.log(ClothesMap);




console.log("Задача: 3");


let students = [
    { id: 1, name: 'Ali', group: 'A', scores: [80, 75, 90], active: true },
    { id: 2, name: 'Vali', group: 'B', scores: [60, 65, 70], active: false },
    { id: 3, name: 'Sami', group: 'A', scores: [90, 95, 100], active: true },
    { id: 4, name: 'Lola', group: 'B', scores: [85, 80, 75], active: true },
    { id: 5, name: 'Nodir', group: 'C', scores: [40, 55, 60], active: false }
]

const studentMap = students.map((item, i) => {
    return {
        name: item.name,
        average: Math.floor( (item.scores[0]+item.scores[1]+item.scores[2])/3),
};
});
console.log(studentMap);








