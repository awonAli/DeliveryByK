import { NextResponse } from 'next/server'
import { getAllOrders, createOrder } from '@/lib/db_temp'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    
    let orders = getAllOrders()
    
    if (status && status !== 'all') {
      orders = orders.filter(o => o.status === status)
    }
    
    if (search) {
      const searchLower = search.toLowerCase()
      orders = orders.filter(o => 
        o.customerName.toLowerCase().includes(searchLower) ||
        o.customerEmail.toLowerCase().includes(searchLower) ||
        o.id.toLowerCase().includes(searchLower)
      )
    }
    
    // Sort by date descending
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    
    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const order = createOrder(body)
    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
