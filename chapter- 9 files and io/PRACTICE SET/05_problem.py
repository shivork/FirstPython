
with open("log.txt") as f:
    content = f.read() # read.lower() AGR JAB NA HO TAB USE KAREGE ABHI PRESENT HAI ISALIYE DETECT HO GAYA HAI 
if 'python' in content: #content.lower(): : ya aap yahi par content ko LOWER mai kar sakte ho  ya read karte samaye 
    print("yes python is present")  
else:
    print("not this type is present")

# isase aap check kar sakte hai ki jo bhi cheeese dhundna habi to kya bah present  hai us text file mai 
# to uske liye ssabse best hai SEARCHING ke liye 
# read ke content ko LOWER kar lo issase  pyton acheche  se detect kar leta hai 
# agar content mai CAPITAL YA FIRST LETTER CAPITAL YA FIRST LETTER SMALL me ho to 
# agr kisi type mai likho ho bas speeeling dekhega bas or bata dega ko hai ya nahi

# agar nahi lagaya to jis bhi  ko detect karwan chahte hai to bah exect dekhega lekin similar
# ko nahi karega detect jai agr aap ne type capital leteer mai kiya hai to capital letter ko hi detect karega 
# small, first wor4d small,big ko nahi karega 


"""
detect karne ke liye word ko """