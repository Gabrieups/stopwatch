import { StatusBar } from 'expo-status-bar';
import { Component, ReactNode } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

class App extends Component {

  constructor(props){
    super(props);
    this.state = {
      time: 0,
      timer: null,
      initButton: 'Iniciar',
      lastRun: '00:00.00',
      clockImg: require('./assets/Cronometro.png')
    };

    this.Init = this.Init.bind(this);
    this.Clean = this.Clean.bind(this);
    this.ActivateClock = this.ActivateClock.bind(this);    
  }

  Init(){
    if (this.timer != null) {
      this.ActivateClock()
      clearInterval(this.timer);
      this.timer = null;
      this.setState({initButton: 'Iniciar'});
    }
    else {
      this.ActivateClock()
      
      this.timer = setInterval(() => {
        this.setState({time: this.state.time + 0.01});
      }, 1)

      this.setState({initButton: 'Parar'})
    }
  }

  Clean(text){
      if (this.timer != null) {
        clearInterval(this.timer);
        this.timer = null;
      }

    this.setState({
      time: 0,
      lastRun: text,
      initButton: 'Iniciar'
    });
  }

  ActivateClock(){
    this.setState({clockImg: require('./assets/CronometroAtivado.png')})
    setTimeout(() => this.setState({clockImg: require('./assets/Cronometro.png')}), 100);
  }

  render() {
    const minutes = Math.floor(this.state.time / 60);
    const seconds = this.state.time % 60;
    const visor = `${String(minutes).padStart(2,'0')}:${seconds.toFixed(2).padStart(5,'0')}`

    return (
      <View style={styles.container}>
        <Image 
          source={this.state.clockImg}
          style={styles.img}
        />
        <Text style={styles.time}>{visor}</Text>

        <View style={styles.btnSection}>
          <TouchableOpacity style={styles.button} onPress={this.Init}>
            <Text style={styles.btnText}>{this.state.initButton}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={() => this.Clean(visor)}>
            <Text style={styles.btnText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.lastRun}>
          {this.state.lastRun != '00:00.00' ? 'Ultimo tempo: ' + this.state.lastRun : ''}
        </Text>

      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1D3557',
    alignItems: 'center',
    justifyContent: 'center',
  },
  time: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 40,
    marginTop: -175
  },
  img:{
    width: 350,
    height: 350
  },
  btnSection: {
    flexDirection: 'row',
    marginTop: 100,
    height: 40
  },
  button:{
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    margin: 17,
    borderRadius: 9
  },
  btnText:{
    fontWeight: 'bold',
    fontSize: 15,
    color: '#1D3557'
  },
  lastRun: {
    marginTop: 40,
    fontSize: 25,
    fontStyle: 'italic',
    color: '#fff'
  }
});

export default App;
