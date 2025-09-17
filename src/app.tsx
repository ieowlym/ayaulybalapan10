import { Suspense, type Component } from 'solid-js';
import { A, useLocation } from '@solidjs/router';

const App: Component = (props: { children: Element }) => {
  const location = useLocation();

  return (
    <div>
      {/* <nav class="bg-slate-100 text-slate-900 px-4">
        <ul class="flex items-center">
          <li class="py-2 px-4">
            <A href="/" class="no-underline hover:underline">
              Home
            </A>
          </li>
          <li class="py-2 px-4">
            <A href="/about" class="no-underline hover:underline">
              About
            </A>
          </li>
          <li class="py-2 px-4">
            <A href="/error" class="no-underline hover:underline">
              Error
            </A>
          </li>

          <li class="text-sm flex items-center space-x-1 ml-auto">
            <span>URL:</span>
            <input
              class="w-75px p-1 bg-white text-sm rounded-lg"
              type="text"
              readOnly
              value={location.pathname}
            />
          </li>
        </ul>
      </nav> */}

      <main class="max-w-2xl mx-auto flex flex-col justify-center">
        <div class='flex flex-row'>
          <img style={{"max-width": "50%"}} class='p-8' src="https://fizmat.kz/wp-content/themes/supergeneral/images/logo.png" alt="" />
          <img style={{"max-width": "50%"}} class='' src="https://i.ibb.co.com/Y4HnfRrT/logo-sq.jpg" alt="" />
        </div>
        <h1 class="text-4xl mx-auto py-7 text-slate-600 font-light text-center px-4">Аяулы Балапанға 10 жыл!</h1>
        {/* <Suspense>{props.children}</Suspense> */}
        <p class='text-2xl mx-auto font-light text-center px-4'>
          {/* Құрметті<br /> */}
          <b>Біздің еріктілеріміз</b><br />
          {/* Мамандандырылған "Жанүя" кешен директоры<br /> */}
          <br />
          Сіздерді үйірмеміздің <b>"Мейірімге толы 10 жыл"</b> атты кешімізге шақырамыз!
        </p>
        {/* <p class='text-2xl mx-auto font-light text-center px-4'>
          Құрметті<br />
          <b>Даулетбекова Марина Маратовна</b><br />
          Мамандандырылған "Жанүя" кешен директоры<br />
          <br />
          Сізді <b>"Мейірімге толы 10 жыл"</b> атты мерекеміздің құрметті қонағы болуға шақырамыз!
        </p> */}
        {/* <p class='text-2xl mx-auto font-light text-center px-4'>
          Құрметті<br />
          <b>Бексерикова Светлана Оменовна</b><br />
          @dvizhenie_dusha_almaty Волонтерлік қозғалыс координаторы<br />
          <br />
          Сізді <b>"Мейірімге толы 10 жыл"</b> атты мерекеміздің құрметті қонағы болуға шақырамыз!
        </p> */}
        {/* <p class='text-2xl mx-auto font-light text-center px-4'>
          Құрметті<br />
          <b>Абдрахманова Шолпан Дакибаевна</b><br />
          "Мейірім" мейірбикелік қызмет орталығының директоры<br />
          <br />
          Сізді <b>"Мейірімге толы 10 жыл"</b> атты мерекеміздің құрметті қонағы болуға шақырамыз!
        </p> */}
        {/* <p class='text-2xl mx-auto font-light text-center px-4'>
          Құрметті<br />
          <b>Узенова Рахия Нурмазанбетовна</b><br />
          Тұрмысы төмен отбасынан шыққан балаларға арналған № 10 мектеп-интернатының педагог ұйымдастырушысы<br />
          <br />
          Сізді <b>"Мейірімге толы 10 жыл"</b> атты мерекеміздің құрметті қонағы болуға шақырамыз!
        </p> */}
        {/* <p class='text-2xl mx-auto font-light text-center px-4'>
          Құрметті<br />
          <b>Раймбеков Куат Оразбекович</b><br />
          Тұрмысы төмен отбасынан шыққан балаларға арналған № 10 мектеп-интернатының директоры<br />
          <br />
          Сізді <b>"Мейірімге толы 10 жыл"</b> атты мерекеміздің құрметті қонағы болуға шақырамыз!
        </p> */}
        <div class='px-4'>
          <p class='text-2xl mx-auto mt-8 font-light text-center'>Өткізілу күні</p>
          <p class='text-3xl mx-auto mt-3 my-6 font-light text-center'>4 Қазан 2025, 10:00</p>
          <img src="https://i.ibb.co.com/4633R93/calendar.png" alt="" />
          <p class='text-2xl mx-auto mt-8 font-light text-center'>Өтетін орны</p>
          <a href="https://2gis.kz/almaty/geo/9429940000799765">
            <img style={{
              width: '40px'
            }} class='mx-auto pt-4 pb-2' src="https://cdn.brandfetch.io/idLzhqAgRw/w/136/h/136/theme/dark/logo.png?c=1dxbfHSJFAPEGdCLU4o5B" alt="" />
          </a>
          <p class='text-3xl mx-auto mt-3 my-6 font-light text-center'>Бұқар Жырау гүлзары 36 Б,<br />РФММ Акт залы</p>
        </div>
        <p class='text-2xl mx-auto font-light text-center'>Құрметпен, <br />
          <b>Аяулы Балапан</b> қайырымдылық үйірмесінің жетекшісі <br />
          <b>Сетербаева Айгүл Дюсетаевна</b> <br />және ұйымдастырушы еріктілер
        </p>
        <div id='footer' class='mx-auto py-8'>
          <a href="https://www.instagram.com/aiayly_balapan_fizmat">
            <img style={{
              width: '32px'
            }} src="https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-original-577x577/s3/052016/untitled-1_201.png?itok=_mJ7D7CI" alt="" />
          </a>
        </div>
      </main>
    </div>
  );
};

export default App;
