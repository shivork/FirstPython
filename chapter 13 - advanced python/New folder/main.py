class library:

    def __init__(self, listofbooks ):
        self.books = listofbooks


        
    def displayavailableBooks(self):
        print("books present inthe library are:  ")  
        for book in self.books:
            print("*" + book)

    def borrowbook(self, bookname):
        if bookname  in self.books:
            print(f"you have been issued {bookname}, plese keep it self ")
            self.books.remove(bookname)
            return True
        else:
            print("sorry, this book has already been  issued to someone else . please wait untill the book is avialable ")           
            return False

    def returnedbook(self, bookname):
        self.books.append(bookname)
        print("thanks for returning this book! i hope yuo enjoyed reading it , have a grat day ahead")


class student:
    def __init__(self):
        self.book = []
    def requestbook(self):
        self.book = input("enter the name of the book you want to borrow: ")
        return self.book
    
    def returnbook(self):
        self.book = input("enter the name of the book you want to return: ")
        return self.book
    


if __name__=="__main__" :
    centralibrary = library(["algorrithms", "django", "clrs", "python notes: "])

    student = student()
    # centralibrary.displayavailableBooks()
    while(True):
        welcomemsg = '''\n =====welcome to central library======
        plese chooose an option :
        1. list all the books 
        2. request a book 
        3. add/return a book 
        4. exit the  library 

   '''
        print(welcomemsg)     
        a = int(input ("enter your choise: "))
        if a == 1 :
            centralibrary.displayavailableBooks()
        elif a ==2:
            centralibrary.borrowbook(student.requestbook())      
        elif a ==3:
            centralibrary.returnedbook(student.returnbook()) 

        elif a ==4:    
            print("thanks for choosing central library! have a great day ") 
            exit()       
    else:
        print("invalid choice")

  