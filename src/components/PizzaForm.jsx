import { useState } from 'react'
import {
  Container,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Row,
  Col,
  Card,
  CardBody,
} from 'reactstrap';


/*

açıklama : pizza siparişi veren bir mağazanın online sipariş formu
hamur kalınlığı, ekstra malzeme, boyut seçimi, adet, parametreleri fiyatı değiştirecektir,
boyut ve hamur kalınlığı seçimi zorunlu olacaktır.
not: bu uygulama sadece frontend kısmıdır, backend tarafı yoktur. fakat form submit edildiğinde success.jsx e yönlendirilecek ( kopya: app.jsx i inceleyin... )

*/


const PIZZA_FIYAT = 85.5 // Pizzanın Baz Fiyatı
const EKSTRA_FIYAT = 5 // Her ekstra malzeme için ek fiyat
const MAX_EKSTRA = 10 // Maksimum ekstra malzeme sayısı

// Ekstra malzemeler
const ekstralar = [
  'Pepperoni',
  'Sosis',
  'Kanada Jambonu',
  'Tavuk Izgara',
  'Soğan',
  'Domates',
  'Mısır',
  'Sucuk',
  'Jalepeno',
  'Sarımsak',
  'Ananas',
  'Kabak',
]

function PizzaForm({ onSiparisVer }) {
  const [adet, setAdet] = useState(1)

    const [boyut, setBoyut] = useState('')
  const [hamur, setHamur] = useState('')
  const [ekstraMalzemeler, setEkstraMalzemeler] = useState([])
const [siparisNotu, setSiparisNotu] = useState('')

const secenekler = [
  { id: 'kucuk', label: 'Küçük', fiyat: 0 },
  { id: 'orta', label: 'Orta', fiyat: 25 },
  { id: 'buyuk', label: 'Büyük', fiyat: 50 },
]

const boyutFiyati =
  secenekler.find((item) => item.id === boyut)?.fiyat || 0

const hamurFiyati = hamur === 'kalin' ? 20 : 0

const ekstraFiyati = ekstraMalzemeler.length * EKSTRA_FIYAT

const birimFiyat =
  PIZZA_FIYAT + boyutFiyati + hamurFiyati + ekstraFiyati

const toplamTutar = birimFiyat * adet
  return (
    <Container className="form-container">
      <Form onSubmit={(e) => {
  e.preventDefault()

  if (!boyut || !hamur) {
    alert('Lütfen boyut ve hamur seçiniz.')
    return
  }

  onSiparisVer({
    adet,
    boyut,
    hamur,
    ekstraMalzemeler,
    siparisNotu,
    toplamTutar
  })
}}>
        <h1>Position Absolute Acı Pizza</h1>

        <div className="info">
          <span className="price">₺</span>
          <span className="rating">4.9</span>
          <span className="reviews">(200)</span>
        </div>

        <p className="description">
          Frontent Dev olarak hala position:absolute kullanıyorsan bu çok acı
          pizza tam sana göre. Pizza, domates, peynir ve genellikle çeşitli
          diğer malzemelerle kaplanmış, daha sonra geleneksel olarak odun
          ateşinde bir fırında yüksek sıcaklıkta pişirilen, genellikle yuvarlak,
          düzleştirilmiş mayalı buğday bazlı hamurdan oluşan İtalyan kökenli
          lezzetli bir yemektir. Küçük bir pizzaya bazen pizzetta denir.
        </p>

  
                <Row>
          <Col xs={12} md={6}>
            <h3>Boyut Seç</h3>
            {secenekler.map((secenek) => (
              <FormGroup check key={secenek.id}>
                <Input
                  type="radio"
                  name="boyut"
                  id={secenek.id}
                  value={secenek.id}
                  checked={boyut === secenek.id}
                  onChange={(e) => setBoyut(e.target.value)}
                />
                <Label for={secenek.id} check>
                  {secenek.label}
                </Label>
              </FormGroup>
            ))}
          </Col>

          <Col xs={12} md={6}>
            <h3>Hamur Seç</h3>
            <Input
              type="select"
              value={hamur}
              onChange={(e) => setHamur(e.target.value)}
            >
              <option value="">Hamur Kalınlığı</option>
              <option value="ince">İnce</option>
              <option value="kalin">Kalın (+20 TL)</option>
            </Input>
          </Col>
        </Row>
</Row>

  type="select"
>
  <option value="">Hamur Kalınlığı</option>
  <option value="ince">İnce</option>
  <option value="kalin">Kalın (+20 TL)</option>
</Input>
          </Col>
        </Row>

        <h3>Ekstra Malzemeler</h3>
        <Row>
           {ekstralar.map((malzeme) => (
  <Col xs={6} md={4} key={malzeme}>
    <FormGroup check>
      <Input
        type="checkbox"
        id={malzeme}
        checked={ekstraMalzemeler.includes(malzeme)}
        onChange={(e) => {
          if (e.target.checked) {
            if (ekstraMalzemeler.length < MAX_EKSTRA) {
              setEkstraMalzemeler([...ekstraMalzemeler, malzeme])
            }
          } else {
            setEkstraMalzemeler(
              ekstraMalzemeler.filter((item) => item !== malzeme)
            )
          }
        }}
      />
      <Label for={malzeme}>
        {malzeme}
      </Label>
    </FormGroup>
  </Col>
))}
            

        </Row>

        <h3>Sipariş Notu</h3>
        <Input
          type="textarea"
          rows="2"
          placeholder="Siparişine eklemek istediğin bir not var mı?"
        value={siparisNotu}
          onChange={(e) => setSiparisNotu(e.target.value)}
        />

        <hr />

        <Row className="order-section">
          <Col xs={12} md={5}>
            <div className="quantity">
            <Button
  type="button"
  className="quantity-btn"
  onClick={() => setAdet(Math.max(1, adet - 1))}
>
  -
</Button>
            
              <span className="quantity-value">{adet}</span>
              <Button
  type="button"
  className="quantity-btn"
  onClick={() => setAdet(adet + 1)}
>
  +
</Button>
            </div>
          </Col>
          <Col xs={12} md={7}>
            <Card className="summary-details">
              <CardBody>
                <h3>Sipariş Toplamı</h3>
               <div className="summary-row">
  <span>Seçimler</span>
  <span>₺{birimFiyat.toFixed(2)}</span>
</div>

<div className="summary-row total">
  <span>Toplam</span>
  <span>₺{toplamTutar.toFixed(2)}</span>
</div>
              </CardBody>
            </Card>
            <Button type="submit" block className="order-button">
              SİPARİŞ VER
            </Button>
          </Col>
        </Row>
      </Form>
    </Container>
  )
}

export default PizzaForm
