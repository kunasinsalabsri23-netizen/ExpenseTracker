interface Transaction{
    id: string,
    category: string,
    amount: number,
    date: string,
    time: string,
    description?: string,
    type: 'income' | 'expense'
}