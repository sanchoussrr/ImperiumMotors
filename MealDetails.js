import {View, Text, StyleSheet} from 'react-native'
function MealDetails({duration, complexity, affordability, style}) {
    return(
        <View style = {[styles.titleY, style ]}>
                        <Text style = {styles.detailItem}>
                          {duration} ETH
                        </Text>
                        <Text style = {styles.detailItem}>{(complexity || '').toUpperCase()} </Text>
                       
                    </View>
    )
}
export default MealDetails

const styles = StyleSheet.create({
     titleY: {
        fontWeight: 'bold',
        fontSize: 14,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 8,
        justifyContent: 'center',
        color: '#fff'
    },
    detailItem:{
        marginHorizontal: 30,
        fontWeight: 'bold',
        fontSize: 15,
        margin: 8,
        textAlign: 'center',
        color: '#fff' // force white text
    },
})