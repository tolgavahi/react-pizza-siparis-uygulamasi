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
const toplamTutar = 0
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

  // Boyut seçeneği / fiyat etkisi
  const secenekler = [
    { id: 'kucuk', label: 'Küçük', fiyat: 0 },
    { id: 'orta', label: 'Orta', fiyat: 25 },
    { id: 'buyuk', label: 'Büyük', fiyat: 50 },
  ]




  return (
    <Container className="form-container">
      { /* Form submit event handler ekleyin */}
      <Form>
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
            {
              /* Boyut seçeneğini radio button olarak buraya ekleyin
                Örnekte tek bir ürün için var ama array den alarak loop ile burada örnek yapıyı koyun
  
                örnek yapı:
              <FormGroup check>
                <Input
                  type="radio"
                  name="boyut"
                  id="kucuk"
                  onChange={}
                />
                <Label for="kucuk" check>
                  Küçük (25cm) (+10 TL)
                </Label>
              </FormGroup>
               
              */
            }

          </Col>
          <Col xs={12} md={6}>
            <h3>Hamur Seç</h3>
            {/*
            Kopya: controlled components ve change event handler ekleyelim... 
            fiyata etkisi selectbox içinde yazıyor, onu dikkate alalım
            */}
            <Input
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
          {
            /*
              Ekstra malzemeleri checkbox olarak buraya ekleyin
              Örnekte tek bir malzeme için için var ama array den alarak loop ile burada örnek yapıyı koyun

              <Col xs={6} md={4}>
                  <FormGroup check>
                    <Input
                      type="checkbox"
                      id=""
                      checked={}
                    />
                    <Label for="">
                      Pepperoni
                    </Label>
                  </FormGroup>
                </Col>
            */
          }

        </Row>

        <h3>Sipariş Notu</h3>
        <Input
          type="textarea"
          rows="2"
          placeholder="Siparişine eklemek istediğin bir not var mı?"
          value=""
        />

        <hr />

        <Row className="order-section">
          <Col xs={12} md={5}>
            <div className="quantity">
              { /* adeti bir azaltacak bir kontrol yazın : parametre : adet */}
              <Button
                type="button"
                className="quantity-btn"
              >
                -
              </Button>
              <span className="quantity-value">{adet}</span>
              { /* adeti bir artıracak bir kontrol yazın : parametre : adet */}
              <Button
                type="button"
                className="quantity-btn"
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
                  <span>₺</span>
                </div>
                <div className="summary-row total">
                  <span>Toplam</span>
                  <span>₺</span>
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
