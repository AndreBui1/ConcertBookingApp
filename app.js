import React,{ useState , Component } from 'react';
import { AppRegistry, Text, View, StyleSheet, Image, TextInput, ImageBackground, TouchableHighlight, Alert, Dimensions, ScrollView } from 'react-native';
import Constants from 'expo-constants';

let deviceHeight = Dimensions.get('window').height;
let deviceWidth = Dimensions.get('window').width;
// You can import from local files
import AssetExample from './components/AssetExample';

// or any pure javascript modules available in npm
import { Card } from 'react-native-paper';

export default class App extends React.Component {


  state = {
    eventInfo: [],
    eventIndex: 0,
    eventSave: [ 
      {
        search: '',
        venue: '',
        name: 'Saved events are here',
        date: '',
        address: '',
        city: '',
        image:'',
        priceMin:0,
        priceMax:0,
        rows: 0,
        seats: 0,
        seating: [],
      }
    ],
    eventSaveIndex: 1,
    eventSaveIndex2: 0,

    search: 'Artist',
    venue: 'venue',
    name: 'name',
    date: 'date',
    address: 'address',
    city: 'city',
    image:'url',
    priceMin:0,
    priceMax:0,
    rows: 0,
    seats: 0,
    result: false,

    userSeats: 0,
    seating: [],

    data: undefined,
    loading: true,

    myEventsPage:'none',
    home2:'block',
    artist2:'none',

    searchPage:'block',
    home:'block',
    artist:'none'
  
  };

 
  booker = () => {
    let seating = new Array(this.state.rows);
    for (let i = 0; i < this.state.rows; i++) {
        seating[i] = new Array(this.state.seats).fill(false);
    }
    this.setState({
      seating: seating
      });
}

reserveSeats = (answer) => {
  /*
    const k = parseInt(prompt("How many seats do you need?"));
    const preference = prompt("Do you need to sit together? (Y/N)").toLowerCase();
    */
    let k = this.state.userSeats;
    let result = false;
    if (answer) {
        this.gather(k, this.state.eventSave[this.state.eventSaveIndex2].seating.length - 1);
        result = this.state.result;
    } else {
        this.scatter(k, this.state.eventSave[this.state.eventSaveIndex2].seating.length - 1);
        result = this.state.result;
    }
    console.log(result);
    if (result) {
        alert(`Reserved ${k} seats.`);
    } else {
        alert(`Failed to reserve ${k} seats.`);
    }
}

gather = (k, maxRow) => {
  let checker = true;
    for (let row = 0; row <= maxRow; row++) {
        let numEmptySeats = 0;
        let firstEmptySeat = -1;
        for (let seat = 0; seat < this.state.eventSave[this.state.eventSaveIndex2].seating[0].length; seat++) {
            if (this.state.eventSave[this.state.eventSaveIndex2].seating[row][seat] == false) {
                if (numEmptySeats == 0) {
                    firstEmptySeat = seat;
                }
                numEmptySeats++;
                if (numEmptySeats == k) {
                    for (let i = firstEmptySeat; i < firstEmptySeat + k; i++) {
                        let save = this.state.eventSave[this.state.eventSaveIndex2]
                        let temp = save.seating;
                        temp[row][i] = true;
                        save.seating = temp;
                        this.setState({
                          eventSave: save
                          });
                    }
                    this.setState({
                        result: true
                    });
                    checker = false;
                    return true;
                    
                }
            } else {
                numEmptySeats = 0;
            }
        }
    }
    if(checker)
    {
    this.setState({
        result: false
    });
    return false;
    }
}

scatter = (k, maxRow) => {
   let checker= true;
    let counter = k;
    if (maxRow < 0 || maxRow >= this.state.eventSave[this.state.eventSaveIndex2].seating) {
      this.setState({
       result: false
      });
      checker = false;
        return false;
        
    }
    for (let row = 0; row <= maxRow; row++) {
        for (let seat = 0; seat < this.state.eventSave[this.state.eventSaveIndex2].seating[0].length; seat++) {
            if (this.state.seating[row][seat] == false) {
                        let save = this.state.eventSave[this.state.eventSaveIndex2]
                        let temp = save.seating;
                        temp[row][seat] = true;
                        save.seating = temp;
                        this.setState({
                          eventSave: save
                          });
                        
                counter--;
                if (counter == 0) {
                  if(checker){
                  this.setState({
                        result: true
                    });
                    return true;
                }
            }
            } else {
                counter = k;
            }
        }
    }
    if(!checker)
    {
    this.setState({
       result: false
     });
    return false;
}
}

 //new stuff  
  useEffect = () => {
    fetch(
      'https://app.ticketmaster.com/discovery/v2/events.json?classificationName=music&dmaId=222&apikey=HmkbA9wDZ78ahAhTDSnRthAJOCYDsEnX'
    )
      .then((response) => response.json())
      .then((json) => {
        this.setData(json);
        this.setEvent();
      })
      .catch((error) => alert(error))
      .finally(() => setLoading(false));
      

  };

    setEvent = () => { 
  
  let check = 0;
  let index = 0;
  let sub="";
  this.setState({
    eventInfo: []
  });
  for(let i=0; i < this.state.data._embedded.events.length; i++)
  {

        for(let j=0; j < this.state.data._embedded.events[i].name.length; j++)
        {
            sub= this.state.data._embedded.events[i].name.substring(j,j + this.state.search.length)


          if(sub === this.state.search )
          {
            
              this.setEventInfo(
                this.state.data._embedded.events[i].name,
                this.state.data._embedded.events[i]._embedded.venues[0].name,
                this.state.data._embedded.events[i].dates.start.dateTime,
                this.state.data._embedded.events[i]._embedded.venues[0].address.line1+',',
                this.state.data._embedded.events[i]._embedded.venues[0].city.name,
                
                this.state.data._embedded.events[i].images[0].url,
                this.state.data._embedded.events[i].priceRanges[0].min,
                this.state.data._embedded.events[i].priceRanges[0].max,
                index

              );  
              
              
            index++;
            check++;
            break;
          }
        }
       if(check === 5)
        {
          break;
        }  
  }
  
  this.setState({
  });
};

setEventInfo = (name,venue,date,address,city,image,priceMin,priceMax,eventIndex) => {
        this.state.eventInfo.splice(this.state.eventInfo.length, 0, {
            name: name,
            venue: venue,
            date: date,
            address: address,
            city: city,
            image: image,
            priceMin: priceMin,
            priceMax: priceMax,
            eventIndex: eventIndex,
            rows: Math.floor(Math.random()+1 * Math.floor(Math.random() * (21) + 5)),
            seats: Math.floor(Math.random()+1 * Math.floor(Math.random() * (66) + 10)),
            
        });
        
     
    }

  setData = (data) =>{
    this.setState({
      data: data
      });
  }

  toArtist  = (eventIndex) => {

    this.setState({
      home: 'none',
      artist: 'block',
      venue: this.state.eventInfo[eventIndex].venue,
      name: this.state.eventInfo[eventIndex].name,
      date: this.state.eventInfo[eventIndex].date,
      address: this.state.eventInfo[eventIndex].address,
      city: this.state.eventInfo[eventIndex].city,
      image: this.state.eventInfo[eventIndex].image,
      priceMin: this.state.eventInfo[eventIndex].priceMin,
      priceMax: this.state.eventInfo[eventIndex].priceMax,
      rows: this.state.eventInfo[eventIndex].rows,
      seats: this.state.eventInfo[eventIndex].seats,
      eventIndex: eventIndex
      });
      this.booker();
      
  }

  toArtistSaved  = (eventSaveIndex) => {
    if(this.state.eventSave[eventSaveIndex].eventSaveIndex > 0)
    {
         this.setState({
          home2: 'none',
          artist2: 'block',
          eventSaveIndex2: eventSaveIndex,
      });
    }
  }

  saveEvent  = () => {
    this.state.eventSave.splice(this.state.eventSave.length, 0, {
      venue: this.state.venue,
      name: this.state.name,
      date: this.state.date,
      address: this.state.address,
      city: this.state.city,
      image: this.state.image,
      priceMin: this.state.priceMin,
      priceMax: this.state.priceMax,
      rows: this.state.rows,
      seats: this.state.seats,
      eventSaveIndex: this.state.eventSaveIndex,
      seating: this.state.seating
        });
        this.setState({
      eventSaveIndex: Number(this.state.eventSaveIndex) + 1
      });
     
  }

  toHome = () => {
    this.setState({
      home: 'block',
      artist: 'none',

      });
  }

  toHome2 = () => {
    this.setState({
      home2: 'block',
      artist2: 'none',

      });
  }

  toSearchPage = () => {
    this.setState({
      searchPage: 'block',
      myEventsPage: 'none',

      });
  }

  toMyEventsPage = () => {
    this.setState({
      searchPage: 'none',
      myEventsPage: 'block',

      });
     
  }

  setLoading = (loading) =>{
    this.setState({loading});
  }


  render() {
    

  return (
    <View style={styles.container}>
      <View style={{ display: this.state.searchPage }}>
        <View style={{ display: this.state.home }}>
          <View style={styles.topBar}>
              <View style={styles.button}>
                <TouchableHighlight
                    onPress= {this.useEffect}
                >
                  <Image
                    source={{ uri: 'data:image/png;base64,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' }}
                    style={{ height: deviceHeight/25, width: deviceHeight/25 }}
                    />
                </TouchableHighlight>
              </View>
              <TextInput style={styles.searchBar}
                onChangeText={(search) => this.setState({search})}
                value={this.state.search}
              />
  
          </View>
          <View style={styles.bodyBar}>
          <ScrollView>
          {this.state.eventInfo.map((open) =>(
            <View style={styles.event}>
              <TouchableHighlight
              onPress= {() => this.toArtist(open.eventIndex)}
              >
                <Text>
                {open.name}
                {'\n'}
                {open.venue}
                {'\n'}
                {open.date}
                {'\n'}
                {open.address} {open.city}
                </Text>
              </TouchableHighlight>
          </View>        
          ))}
            </ScrollView>
          </View>
        </View>
        <View style={{ display: this.state.artist }}>
          <View style={styles.artistBox}> 
              <View style={styles.button}>
                <TouchableHighlight
                    onPress= {this.toHome}
                      
                >
                    <Image
                      source={{ uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHYAAAB2CAMAAAAqeZcjAAAAYFBMVEX///8AAAD4+Pg2Njabm5tKSkq3t7f8/PyxsbESEhLNzc1FRUVfX19lZWUbGxvIyMh7e3vr6+tRUVG9vb3a2tojIyOTk5Nubm6qqqoMDAzU1NSMjIzy8vLh4eF1dXUuLi6SKCHHAAAB7ElEQVRoge3a63KCMBAF4CwqUPDSKOKlXt7/LW2tWMnVGdiT6cye32G+EUJ2E1RKIpFIJBKJ5J5sNS0zuFrVRFSj1T3dU2LV9lelHVSdP1RaA1E96VSa4dTjgRKwJVEC9osSsKcFJWDPNSVgqyUlYPcmCmE/bZWfLdYOlZ09W48Vwa6cKDc79aisbOGaTOysdk4mbraZ+FU+dnMIqGysdzJ1bDYghU+9hFU6TAbkWrdO+GQWnNHjekiNe2UaNbml5vwo0cJU2/g1I2TbR7MdRCXqqVb3AmHt7gXBlvHRDCxmMhksbDL1WB0qOGxsFSw4XKyjFQaw/u6FkXW3wuzsPD6IgfX1wszsIj6Gg0W/Og/2Iw2LXRSf7DENaxzCwFhsxftjMc2izfYO9oBscFfJyKoMXIWerRS25r60q8gH/NKw6lkSNnRIwskCO/Q+q5otRF0arCogFelistHjklHS2Kw6sm/83F/N3lgqpwOy0U5VvVGDfRcOTB5psbxHWgMTPHPkYyMbXjY2XJMY2dCSxcmqwrtTYWX9N5qZVWf3m8TNqsy5/2Vn3bUBwKrqmoRV2rrRENbeJ4FYtVomYY12Fsb2izBO7X1XRbJKd4f64L8ude3sHst+14Yt/sf+5JS3G+A8lkgkEolE8t9yA/HtH5JZjWIxAAAAAElFTkSuQmCC' }}
                      style={{ height: deviceHeight/25, width: deviceHeight/25 }}
                      />
                </TouchableHighlight>
              </View>
              <View style={styles.imageBox}>
                <Image
                      source={this.state.image}
                      style={{ height: deviceHeight/3, width: deviceHeight/3 }}
                      />
              </View>
              <Text style={styles.textBar}> 
              {this.state.name}
              </Text>
              <Text style={styles.textBar}> 
              {this.state.date}
              </Text>
              <Text style={styles.textBar}>
              {this.state.venue}
              </Text>
              <Text style={styles.textBar}> 
              {this.state.address} {this.state.city}
              </Text>
              <Text style={styles.textBar}> 
              Price: ${this.state.priceMin}-{this.state.priceMax}
              </Text>
              <Text style={styles.textBar}> 
              Rows: {this.state.rows}
              </Text>
              <Text style={styles.textBar}> 
              Seats: {this.state.seats}
              </Text>
              <TouchableHighlight
                    onPress= {this.saveEvent}
                >
                  <View style={styles.buttonView}> 
                  Save Event
                  </View>
              </TouchableHighlight>
              
          </View>
        </View>
      </View>
      <View style={{ display: this.state.myEventsPage }}>
        <View style={{ display: this.state.home2 }}>
          <View style={styles.topBar}> 
          </View>
          <View style={styles.bodyBar}>
            {this.state.eventSave.map((close) =>(
              <View style={styles.event}>
                <TouchableHighlight
                onPress= {() => this.toArtistSaved(close.eventSaveIndex)}
                >
                  <Text>
                  {close.name}
                  {'\n'}
                  {close.venue}
                  {'\n'}
                  {close.date}
                  {'\n'}
                  {close.address} {close.city}
                  </Text>
                </TouchableHighlight>
            </View>        
            ))} 
          </View>
        </View>
        <View style={{ display: this.state.artist2 }}>
        <View style={styles.artistBox}>
          <View style={styles.button}>
                <TouchableHighlight
                    onPress= {this.toHome2}
                      
                >
                    <Image
                      source={{ uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHYAAAB2CAMAAAAqeZcjAAAAYFBMVEX///8AAAD4+Pg2Njabm5tKSkq3t7f8/PyxsbESEhLNzc1FRUVfX19lZWUbGxvIyMh7e3vr6+tRUVG9vb3a2tojIyOTk5Nubm6qqqoMDAzU1NSMjIzy8vLh4eF1dXUuLi6SKCHHAAAB7ElEQVRoge3a63KCMBAF4CwqUPDSKOKlXt7/LW2tWMnVGdiT6cye32G+EUJ2E1RKIpFIJBKJ5J5sNS0zuFrVRFSj1T3dU2LV9lelHVSdP1RaA1E96VSa4dTjgRKwJVEC9osSsKcFJWDPNSVgqyUlYPcmCmE/bZWfLdYOlZ09W48Vwa6cKDc79aisbOGaTOysdk4mbraZ+FU+dnMIqGysdzJ1bDYghU+9hFU6TAbkWrdO+GQWnNHjekiNe2UaNbml5vwo0cJU2/g1I2TbR7MdRCXqqVb3AmHt7gXBlvHRDCxmMhksbDL1WB0qOGxsFSw4XKyjFQaw/u6FkXW3wuzsPD6IgfX1wszsIj6Gg0W/Og/2Iw2LXRSf7DENaxzCwFhsxftjMc2izfYO9oBscFfJyKoMXIWerRS25r60q8gH/NKw6lkSNnRIwskCO/Q+q5otRF0arCogFelistHjklHS2Kw6sm/83F/N3lgqpwOy0U5VvVGDfRcOTB5psbxHWgMTPHPkYyMbXjY2XJMY2dCSxcmqwrtTYWX9N5qZVWf3m8TNqsy5/2Vn3bUBwKrqmoRV2rrRENbeJ4FYtVomYY12Fsb2izBO7X1XRbJKd4f64L8ude3sHst+14Yt/sf+5JS3G+A8lkgkEolE8t9yA/HtH5JZjWIxAAAAAElFTkSuQmCC' }}
                      style={{ height: deviceHeight/25, width: deviceHeight/25 }}
                      />
                </TouchableHighlight>
              </View>
              <View style={styles.imageBox}>
                <Image
                      source={this.state.eventSave[this.state.eventSaveIndex2].image}
                      style={{ height: deviceHeight/3, width: deviceHeight/3 }}
                      />
              </View>
              <Text style={styles.textBar}> 
              {this.state.eventSave[this.state.eventSaveIndex2].name}
              </Text>
              <Text style={styles.textBar}> 
              {this.state.eventSave[this.state.eventSaveIndex2].date}
              </Text>
              <Text style={styles.textBar}>
              {this.state.eventSave[this.state.eventSaveIndex2].venue}
              </Text>
              <Text style={styles.textBar}> 
              {this.state.eventSave[this.state.eventSaveIndex2].address} {this.state.eventSave[this.state.eventSaveIndex2].city}
              </Text>
              <Text style={styles.textBar}> 
              Price: ${this.state.eventSave[this.state.eventSaveIndex2].priceMin}-{this.state.eventSave[this.state.eventSaveIndex2].priceMax}
              </Text>
              <Text style={styles.textBar}> 
              Rows: {this.state.eventSave[this.state.eventSaveIndex2].rows}
              </Text>
              <Text style={styles.textBar}> 
              Seats: {this.state.eventSave[this.state.eventSaveIndex2].seats}
              </Text>
              <View style={styles.seatOrganizer}>
                <Text style={styles.questionTest}> 
                How many seats do you need?
                </Text>
                <View style={styles.buttonView}> 
                  <TextInput style={styles.seatInput}
                            keyboardType = 'numeric'
                            onChangeText={(userSeats) => this.setState({userSeats})}
                            value={this.state.userSeats}
                        />
                </View>
              </View>
              <View style={styles.seatOrganizer}>
                <Text style={styles.questionTest}> 
                Do you need to sit together?
                </Text>
                <View style={styles.seatButton}> 
                <TouchableHighlight
                            onPress = {() => this.reserveSeats(true)}
                        >
                            <Text> 
                            yes
                            </Text>
                        </TouchableHighlight>
                </View>
                <View style={styles.seatButton}>
                  <TouchableHighlight
                            onPress = {() => this.reserveSeats(false)}
                        >
                            <Text> 
                            no
                            </Text>
                    </TouchableHighlight>
                  
                </View> 
              </View>
        </View> 
        </View>
      </View> 
      <View style={styles.navbar}> 
        <View style={styles.navButton}> 
          <TouchableHighlight
                    onPress= {this.toSearchPage}
                >
                  <Text style={styles.buttonText}> 
                    Search
                  </Text>
          </TouchableHighlight>
        </View>
        <View style={styles.navButton}> 
          <TouchableHighlight
                    onPress= {this.toMyEventsPage}
                >
                  <Text style={styles.buttonText}> 
                  My Events
                  </Text>
          </TouchableHighlight>
        </View>
      </View>
    </View>
  );
}
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    justifyContent: 'center',
    alignItems: 'center',
    width: deviceWidth,
    height: deviceHeight/10,
    paddingTop: Constants.statusBarHeight,
    paddingLeft: deviceWidth*1/115,
    flexDirection:'row',
    backgroundColor: 'darkcyan',
  },
 
  searchBar: {
    width: deviceWidth*4/6,
    paddingHorizontal:deviceWidth*1/30,
    marginLeft:deviceWidth*1/30,
    height: deviceHeight/29,
    backgroundColor: 'white',
    justifyContent:'center',
    color:'black',
    fontWeight:'bold',
    fontSize:deviceHeight/55,
    
  },
  event:{
    backgroundColor:'white',
    borderColor:'black',
    borderWidth: deviceHeight/200,
    height: deviceHeight*1.9/10,
    width: deviceWidth*50/60,
    margin:deviceWidth*1.5/100,
  },
  imageBox:{
      height: (deviceHeight/3)+ deviceHeight/100,
      borderColor:'black',
    borderWidth: deviceHeight/200,
      justifyContent: 'center',
      alignItems: 'center',
  },
  bodyBar:{
    backgroundColor:'lightgrey',
    height: deviceHeight*8/10,
    alignItems: 'center',
  },
  artistBox:{
    backgroundColor:'lightgrey',
    height: deviceHeight*9/10,
    alignItems: 'center',
  },
  button:{
    height: deviceHeight/25,
    width: deviceHeight/25,
  },
  questionTest: {
    width: deviceWidth*4/6,
    paddingHorizontal:deviceWidth*1/30,
    marginLeft:deviceWidth*1/30,
    height: deviceHeight/29,
    justifyContent:'center',
    color:'black',
    fontWeight:'bold',
    fontSize:deviceHeight/50,
    
  },
  navbar:{
    backgroundColor:'darkcyan',
    height:(deviceHeight/10),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  textBar :{
     color: 'black',
     fontWeight:'bold',
     fontSize:deviceHeight/40
  },
  navButton:{
    backgroundColor:'white',
    height:(deviceHeight/15),
    width: deviceHeight/5,
    alignItems: 'center',
    justifyContent: 'center',
    margin: deviceHeight/13
  },
  buttonView:{
    height:(deviceHeight/15),
    width: deviceHeight/5,
    backgroundColor: 'darkcyan',
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatButton:{
    backgroundColor:'darkcyan',
    height:(deviceHeight/15),
    width: deviceHeight/5,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: deviceHeight/16
  },
  seatInput:{
     width: deviceHeight/5,
  },
  seatOrganizer:{

      alignItems: 'center',
      justifyContent: 'space-evenly',
      height:(deviceHeight/10),
      width: deviceWidth,
      flexDirection:'row',
  },
});
