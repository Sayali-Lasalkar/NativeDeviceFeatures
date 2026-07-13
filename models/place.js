export class Place{
    constructor(title,imageUri,location,id){
        this.title = title;
        this.imageUri=imageUri;
        this.address=location.address;
        this.location = {lat:location.lat,lng:location.lng};//location has obj{lat:0.141241, lng:127.121}
        this.id=id;
    }
}





//defined blue prints of places with classes 
//constructor function of this class we accept different argument and initialize different prperties for this class 