'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Plus, ShoppingCart, CheckCircle2, Circle, Trash2, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

interface ShoppingItem {
  id: string
  name: string
  completed: boolean
  listId: string
  createdAt: string
  updatedAt: string
}

interface ShoppingList {
  id: string
  name: string
  createdAt: string
  updatedAt: string
  items: ShoppingItem[]
}

export default function Home() {
  const [shoppingLists, setShoppingLists] = useState<ShoppingList[]>([])
  const [selectedList, setSelectedList] = useState<ShoppingList | null>(null)
  const [isCreateListOpen, setIsCreateListOpen] = useState(false)
  const [newListName, setNewListName] = useState('')
  const [newItemName, setNewItemName] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [showCelebration, setShowCelebration] = useState(false)
  const [previousProgress, setPreviousProgress] = useState(0)
  const itemInputRef = React.useRef<HTMLInputElement>(null)

  const calculateProgress = useCallback((items: ShoppingItem[]) => {
    if (items.length === 0) return 0
    const completedItems = items.filter(item => item.completed).length
    return Math.round((completedItems / items.length) * 100)
  }, [])

  // Carregar listas do localStorage
  useEffect(() => {
    const savedLists = localStorage.getItem('shoppingLists')
    if (savedLists) {
      setShoppingLists(JSON.parse(savedLists))
    }
    setIsLoading(false)
  }, [])

  // Salvar listas no localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('shoppingLists', JSON.stringify(shoppingLists))
    }
  }, [shoppingLists, isLoading])

  // Detectar quando a lista atinge 100%
  useEffect(() => {
    if (selectedList) {
      const currentProgress = calculateProgress(selectedList.items)
      if (currentProgress === 100 && previousProgress < 100 && selectedList.items.length > 0) {
        setShowCelebration(true)
        setTimeout(() => setShowCelebration(false), 3000)
      }
      setPreviousProgress(currentProgress)
      
      // Focar no input de itens quando a lista é selecionada
      setTimeout(() => {
        itemInputRef.current?.focus()
      }, 100)
    }
  }, [selectedList, previousProgress, calculateProgress])

  const createNewList = () => {
    if (!newListName.trim()) return

    const newList: ShoppingList = {
      id: Date.now().toString(),
      name: newListName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      items: []
    }

    setShoppingLists([newList, ...shoppingLists])
    setNewListName('')
    setIsCreateListOpen(false)
  }

  const addItemToList = (listId: string) => {
    if (!newItemName.trim()) return

    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: newItemName,
      completed: false,
      listId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    setShoppingLists(lists =>
      lists.map(list => {
        if (list.id === listId) {
          const updatedList = {
            ...list,
            items: [...list.items, newItem],
            updatedAt: new Date().toISOString()
          }
          // Atualizar selectedList se for a lista atual
          if (selectedList && selectedList.id === listId) {
            setSelectedList(updatedList)
          }
          return updatedList
        }
        return list
      })
    )

    setNewItemName('')
    
    // Focar novamente no input após adicionar item
    setTimeout(() => {
      itemInputRef.current?.focus()
    }, 100)
  }

  const toggleItemCompletion = (listId: string, itemId: string) => {
    setShoppingLists(lists =>
      lists.map(list => {
        if (list.id === listId) {
          const updatedList = {
            ...list,
            items: list.items.map(item =>
              item.id === itemId
                ? { ...item, completed: !item.completed, updatedAt: new Date().toISOString() }
                : item
            ),
            updatedAt: new Date().toISOString()
          }
          // Atualizar selectedList se for a lista atual
          if (selectedList && selectedList.id === listId) {
            setSelectedList(updatedList)
          }
          return updatedList
        }
        return list
      })
    )

    // Efeito de vibração em dispositivos móveis
    if ('vibrate' in navigator) {
      navigator.vibrate(50)
    }
  }

  const deleteList = (listId: string) => {
    setShoppingLists(lists => lists.filter(list => list.id !== listId))
    if (selectedList?.id === listId) {
      setSelectedList(null)
    }
  }

  const deleteItem = (listId: string, itemId: string) => {
    setShoppingLists(lists =>
      lists.map(list => {
        if (list.id === listId) {
          const updatedList = {
            ...list,
            items: list.items.filter(item => item.id !== itemId),
            updatedAt: new Date().toISOString()
          }
          // Atualizar selectedList se for a lista atual
          if (selectedList && selectedList.id === listId) {
            setSelectedList(updatedList)
          }
          return updatedList
        }
        return list
      })
    )
  }

  const sortedLists = [...shoppingLists].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50 p-4">
      {/* Animação de celebração */}
      {showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <div className="text-2xl font-bold text-blue-600 animate-pulse">
              Lista Completa!
            </div>
          </div>
        </div>
      )}
      
      <div className="max-w-4xl mx-auto">
        {/* Cabeçalho */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative w-32 h-16">
              <img
                src="/kraemer-logo-1024.png"
                alt="Kraemer Supermercados"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
            <ShoppingCart className="h-10 w-10 text-blue-600" />
            Listas de Compras
          </h1>
          <p className="text-gray-600">Organize suas compras no Kraemer Supermercados de forma simples e eficiente</p>
        </div>

        {/* Botão para criar nova lista */}
        <div className="mb-6 flex justify-center">
          <Dialog open={isCreateListOpen} onOpenChange={setIsCreateListOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg">
                <Plus className="h-5 w-5 mr-2" />
                Nova Lista de Compras
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Criar Nova Lista</DialogTitle>
                <DialogDescription>
                  Dê um nome para sua nova lista de compras
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Nome
                  </Label>
                  <Input
                    id="name"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    className="col-span-3"
                    placeholder="Ex: Compras semanais Kraemer"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={createNewList} disabled={!newListName.trim()}>
                  Criar Lista
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Conteúdo principal */}
        {selectedList ? (
          /* Detalhes da lista selecionada */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{selectedList.name}</h2>
                <p className="text-gray-600 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Criada em {format(new Date(selectedList.createdAt), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelectedList(null)}
                >
                  Voltar
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => deleteList(selectedList.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Progresso */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Progresso</span>
                  <Badge 
                    variant={calculateProgress(selectedList.items) === 100 ? "default" : "outline"}
                    className={
                      calculateProgress(selectedList.items) === 100 
                        ? "bg-blue-600 hover:bg-blue-700 transition-all duration-300" 
                        : ""
                    }
                  >
                    {calculateProgress(selectedList.items)}%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress 
                  value={calculateProgress(selectedList.items)} 
                  className="h-3 transition-all duration-300" 
                />
                <p className="text-sm text-gray-600 mt-2">
                  {selectedList.items.filter(item => item.completed).length} de {selectedList.items.length} itens encontrados
                </p>
              </CardContent>
            </Card>

            {/* Adicionar novo item */}
            <Card>
              <CardHeader>
                <CardTitle>Adicionar Item</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    ref={itemInputRef}
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="Digite o item do Kraemer..."
                    onKeyPress={(e) => e.key === 'Enter' && addItemToList(selectedList.id)}
                  />
                  <Button onClick={() => addItemToList(selectedList.id)} disabled={!newItemName.trim()}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Lista de itens */}
            <Card>
              <CardHeader>
                <CardTitle>Itens da Lista</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedList.items.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">Nenhum item na lista. Adicione itens acima!</p>
                ) : (
                  <div className="space-y-2">
                    {selectedList.items.map((item) => (
                      <div
                        key={item.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 ${
                          item.completed 
                            ? 'bg-blue-50 border-blue-200' 
                            : 'hover:bg-gray-50 border-gray-200'
                        }`}
                      >
                        <Checkbox
                          checked={item.completed}
                          onCheckedChange={() => toggleItemCompletion(selectedList.id, item.id)}
                          className={item.completed ? 'data-[state=checked]:bg-blue-600' : ''}
                        />
                        <span
                          className={`flex-1 transition-all duration-200 ${
                            item.completed 
                              ? 'line-through text-gray-500' 
                              : 'text-gray-800'
                          }`}
                        >
                          {item.name}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteItem(selectedList.id, item.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Lista de todas as listas */
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sortedLists.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Nenhuma lista de compras</h3>
                <p className="text-gray-500">Crie sua primeira lista para começar!</p>
              </div>
            ) : (
              sortedLists.map((list) => {
                const progress = calculateProgress(list.items)
                return (
                  <Card
                    key={list.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedList(list)}
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="truncate">{list.name}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            deleteList(list.id)
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {format(new Date(list.createdAt), "dd/MM/yyyy", { locale: ptBR })}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Progresso</span>
                          <Badge variant={progress === 100 ? "default" : "outline"}>
                            {progress}%
                          </Badge>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <p className="text-xs text-gray-500">
                          {list.items.filter(item => item.completed).length} de {list.items.length} itens
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </div>
        )}
      </div>
    </div>
  )
}