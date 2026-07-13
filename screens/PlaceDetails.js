import { ScrollView ,View,Text,Image, StyleSheet} from "react-native";
import OutlinedButton from "../components/ui/OutlinedButton";
import { Colors } from "../constants/colors";
import { useEffect, useState } from "react";

function PlaceDetails({route,navigation}){
  const [fetchedPlace,setFetchedPlace]=  useState()

function showOnMapHnadler(){
navigation.navigate('Map',
    {
      initialLat:fetchedPlace.location.lat,
        initialLng:fetchedPlace.location.lng,
    }
)
}
const selectedPlaceId = route.params.placeId
useEffect(()=>{
    async function loadPlaceData(){
      const place =  await fetchPlaceDetails(selectedPlaceId);
      setFetchedPlace(place);
navigation.setOptions({
    title:place.title
});
    }
//use selectedPlaceId to fetch data for single place
loadPlaceData();
},[selectedPlaceId]);

if (!fetchedPlace){
    return(
        <View style={styles.fallback} >
            <Text>Loading place data...</Text>
        </View>
    )
}

    return (<ScrollView >
        <Image style={styles.image} source={{uri:fetchedPlace.imageUri}}/>
        <View style={styles.locationConatiner}>
            <View style={styles.addressContainer}>
                <Text style={styles.address}>{fetchedPlace.address}</Text>
            </View>
            <View>
                <OutlinedButton icon="map" onPress={showOnMapHandler}>
View on map
                </OutlinedButton>
            </View>
        </View>
    </ScrollView>)
}

export default PlaceDetails;

const styles= StyleSheet.create({
    fallback:{
        flex:1,
        justifayContent :'center',
        alignItems:'center'
    },
    image:{
        height:'35%',
        minHeight:300,
        width:'100%'
    },
    locationConatiner:{
        justifyContent:'center',
        alignItems:'center'
    },
    addressContainer:{
        padding:20
    },
    address:{
        color:Colors.primary500,
        textAlign:'center',
        fontWeight:'bold',
        fontSize:16
    }
})