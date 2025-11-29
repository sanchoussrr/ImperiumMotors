import {View, Text, Pressable, Image, StyleSheet, Platform} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import MealDetails from './MealDetails'
function MealItem({id, title, imageUrl, duration, complexity, affordability, onPress}) {
    const navigation = useNavigation()
    function selectMealItemHandler() {
 navigation.navigate("CarDetail", {
        mealId: id
    })
    }
    return <View style = {styles.mealItem}>
        <Pressable  style={({pressed}) => ( pressed ? styles.buttonPressed : null)} onPress={selectMealItemHandler}>
            <View>
                <Image source={{uri: imageUrl }}  style={styles.image}/>
                <Text style = {styles.title}>{title}</Text>
               
            </View>
            
        </Pressable>
    </View>
}
export default MealItem

const styles = StyleSheet.create({
     buttonPressed:{
        opacity: 0.5
     },
   
    mealItem: {
        margin: 16,
        borderRadius: 50,
        overflow: 'hidden',
        backgroundColor:'white'
    },
    image: {
        width: '100%',
        height: 200
    },
    title: {
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 18,
        margin: 16
    },
})