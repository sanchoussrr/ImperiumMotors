import {View, Text, StyleSheet} from 'react-native'
function Subtitle({children}) {
    return(
        <View>

        
        <View style = {styles.subtitleContainer}>
            <Text style = {styles.subtitle}>{children}</Text>
        </View>
        </View>
    )
}
export default Subtitle

const styles = StyleSheet.create({
    subtitle:{
        color: 'black',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#fff'
    },
    subtitleContainer:{
 borderBottomColor: 'black',
        borderBottomWidth: 2,
        padding: 6,

                marginHorizontal:12,
                marginVertical: 4,
                 color: '#fff'
    }
})