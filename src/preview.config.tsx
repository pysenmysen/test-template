// This project's entry for the GrebFig preview (preview/): each Figma set (as named in design/specs.json) mapped to
// its component. The preview draws the set's showcase (states, modes, variants, behaviour, switches) and asks for one
// Cell at a time; Hover, Pressed, Focus and Focus visible are its own. Texts are Figma's ("Label", "Buy").
import type { Cell, PreviewConfig } from '../preview/types'
import { AccordionDefault } from './components/AccordionDefault/AccordionDefault'
import { AccordionHeader } from './components/AccordionHeader/AccordionHeader'
import { BreadcrumbItem } from './components/BreadcrumbItem/BreadcrumbItem'
import { BreadcrumbTrail } from './components/BreadcrumbTrail/BreadcrumbTrail'
import type { ButtonSize } from './components/Button/Button'
import { ButtonPrimary } from './components/ButtonPrimary/ButtonPrimary'
import { ButtonPrimaryIcon } from './components/ButtonPrimaryIcon/ButtonPrimaryIcon'
import { ButtonSecondary } from './components/ButtonSecondary/ButtonSecondary'
import { ButtonSecondaryIcon } from './components/ButtonSecondaryIcon/ButtonSecondaryIcon'
import { InputListbox } from './components/InputListbox/InputListbox'
import type { ListOption } from './components/InputListbox/useCombobox'
import { InputListboxOption } from './components/InputListboxOption/InputListboxOption'
import { InputListboxSearch } from './components/InputListboxSearch/InputListboxSearch'
import { InputPassword } from './components/InputPassword/InputPassword'
import { InputPhone } from './components/InputPhone/InputPhone'
import { InputSelect } from './components/InputSelect/InputSelect'
import { InputTextfield } from './components/InputTextfield/InputTextfield'
import { LinkPrimary } from './components/LinkPrimary/LinkPrimary'
import { TabBar } from './components/TabBar/TabBar'
import { TabItem } from './components/TabItem/TabItem'

// Figma's sample texts and lists
const countries: ListOption[] = [
  ['Aland Islands', '(+358)'], ['Albania', '(+355)'], ['Andorra', '(+376)'], ['Austria', '(+43)'], ['Belarus', '(+375)'],
  ['Belgium', '(+32)'], ['Bulgaria', '(+359)'], ['Croatia', '(+385)'], ['United Kingdom', '(+44)'],
].map(([label, countryCode]) => ({ value: label, label, countryCode, flag: {} }))
const phoneCountries: ListOption[] = countries.map((c) => ({ ...c, countryCode: c.countryCode!.replace(/[()]/g, '') }))
const search = { search: 'Search' as const, placeholder: 'Search..' }

const text = (c: Cell, prop: string, fallback: string) => (c.textProp === prop && c.text) || fallback
const on = (c: Cell, prop: string, fallback = true) => (c.props[prop] === undefined ? fallback : !!c.props[prop])
const disabled = (c: Cell) => c.state === 'Disabled'
// Behaviour and width cells: w-full where the showcase asks for the fill width
const fill = (c: Cell) => (c.width === 'fill' ? 'w-full' : undefined)

const labelButton = (Button: typeof ButtonPrimary, size: ButtonSize) => (c: Cell) => {
  const icon = on(c, 'showLeftIcon') ? { leftIcon: 'Plus' as const } : { rightIcon: 'Plus' as const }
  return <Button size={size} buttonLabel={text(c, 'buttonLabel', 'Label')} disabled={disabled(c)} className={fill(c)} {...icon} />
}
const iconButton = (Button: typeof ButtonPrimaryIcon, size: ButtonSize) => (c: Cell) => (
  <Button size={size} icon="Plus" aria-label="Add" disabled={disabled(c)} />
)

export const config: PreviewConfig = {
  stage: 'bg-ui-background-default text-ui-content-primary',
  sets: {
    'Button/Primary/Md': { page: 'Actions', render: labelButton(ButtonPrimary, 'Md') },
    'Button/Primary/Sm': { page: 'Actions', render: labelButton(ButtonPrimary, 'Sm') },
    'Button/PrimaryIcon/Md': { page: 'Actions', render: iconButton(ButtonPrimaryIcon, 'Md') },
    'Button/PrimaryIcon/Sm': { page: 'Actions', render: iconButton(ButtonPrimaryIcon, 'Sm') },
    'Button/Secondary/Md': { page: 'Actions', render: labelButton(ButtonSecondary, 'Md') },
    'Button/Secondary/Sm': { page: 'Actions', render: labelButton(ButtonSecondary, 'Sm') },
    'Button/SecondaryIcon/Md': { page: 'Actions', render: iconButton(ButtonSecondaryIcon, 'Md') },
    'Button/SecondaryIcon/Sm': { page: 'Actions', render: iconButton(ButtonSecondaryIcon, 'Sm') },

    'Link/Primary': {
      page: 'Actions',
      render: (c) => {
        const icon = on(c, 'showLeftIcon') ? { leftIcon: 'Plus' as const } : { rightIcon: 'Plus' as const }
        return <LinkPrimary href="#" label={c.text || 'Label'} disabled={disabled(c)} {...icon} />
      },
    },
    'Breadcrumb/Trail': {
      page: 'Actions',
      render: (c) => {
        const crumbs = ['Home', 'Women', 'Clothing', 'Dresses'].slice(0, c.count ?? 1).map((label) => ({ label, href: '#' }))
        return <BreadcrumbTrail trailContainer={on(c, 'showTrailContainer') ? crumbs : undefined} active={{ label: 'Active link' }} />
      },
    },
    'Breadcrumb/Item': { page: 'Actions', render: (c) => <BreadcrumbItem href="#" label={c.text || 'Home'} current={c.state === 'Current'} /> },
    'Tab/Bar': {
      page: 'Actions',
      render: (c) => <TabBar aria-label="Tabs" tabContainer={Array.from({ length: c.count ?? 2 }, (_, i) => ({ label: `Label ${i + 1}` }))} />,
    },
    'Tab/Item': { page: 'Actions', render: (c) => <TabItem label={c.text || 'Label'} selected={c.state === 'Selected'} /> },
    'Accordion/Default': {
      page: 'Actions',
      render: (c) => (
        <AccordionDefault header={{ headerLabel: 'Label' }} open={!!c.props.open} onOpenChange={(o) => c.onState?.(o)}>
          {Array.from({ length: c.count ?? 3 }, (_, i) => <LinkPrimary key={i} href="#" label="Label" rightIcon="Plus" />)}
        </AccordionDefault>
      ),
    },
    'Accordion/Header/Md': { page: 'Actions', render: (c) => <AccordionHeader headerLabel={c.text || 'Label'} icon="Plus" className="w-full" /> },

    'Input/Textfield': {
      page: 'Form & inputs',
      render: (c) => (
        <InputTextfield
          inputLabel={text(c, 'inputLabel', 'Label')}
          defaultValue={c.title === 'Empty' ? undefined : text(c, 'userInput', 'customer@gmail.com')}
          type="email"
          autoComplete="email"
          message={on(c, 'showMessage') && c.state !== 'Error' ? text(c, 'message', 'For delivery updates only') : undefined}
          error={c.state === 'Error' ? 'Enter a valid email address' : undefined}
          disabled={disabled(c)}
          required={c.required}
        />
      ),
    },
    'Input/Password': {
      page: 'Form & inputs',
      render: (c) => (
        <InputPassword
          inputLabel={text(c, 'inputLabel', 'Password')}
          showPassword="Show"
          showPasswordLabel="Show password"
          defaultValue={c.title === 'Empty' ? undefined : text(c, 'userPassword', 'password1234').replace(/•/g, 'x')}
          defaultRevealed={c.title === 'Revealed'}
          message={on(c, 'showMessage') && c.state !== 'Error' ? text(c, 'message', 'At least 8 characters') : undefined}
          error={c.state === 'Error' ? 'At least 8 characters' : undefined}
          disabled={disabled(c)}
          required={c.required}
        />
      ),
    },
    'Input/Phone': {
      page: 'Form & inputs',
      render: (c) => (
        <InputPhone
          inputLabel={text(c, 'inputLabel', 'Phone')}
          countries={phoneCountries}
          defaultCountry="United Kingdom"
          defaultValue={c.title === 'Empty' ? undefined : text(c, 'userInput', '79 000 00 00')}
          message={on(c, 'showMessage') && c.state !== 'Error' ? text(c, 'message', 'For delivery updates') : undefined}
          error={c.state === 'Error' ? 'Enter a valid phone number' : undefined}
          disabled={disabled(c)}
          required={c.required}
          showDropDown={c.open || undefined}
          listbox={{ searchBar: search, placeholder: 'No available results' }}
        />
      ),
    },
    'Input/Select': {
      page: 'Form & inputs',
      render: (c) => (
        <InputSelect
          inputLabel={text(c, 'inputLabel', 'Label')}
          options={c.textProp === 'userSelection' && c.text ? [{ value: 'long', label: c.text, countryCode: '(+44)', flag: {} }, ...countries] : countries}
          defaultValue={c.title === 'Empty' || c.textProp === 'placeholder' ? undefined : c.textProp === 'userSelection' && c.text ? 'long' : 'United Kingdom'}
          placeholder={text(c, 'placeholder', 'Select country')}
          showCountryCode={on(c, 'showCountryCode')}
          chevron="ChevronDown"
          message={on(c, 'showMessage') && c.state !== 'Error' ? text(c, 'message', 'Select a delivery country') : undefined}
          error={c.state === 'Error' ? 'Select a country' : undefined}
          disabled={disabled(c)}
          required={c.required}
          showDropDown={c.open || undefined}
          listbox={{ searchBar: search, placeholder: 'No available results' }}
        />
      ),
    },
    'Input/Listbox': {
      page: 'Form & inputs',
      render: (c) => {
        const empty = c.state === 'Empty' || c.variant?.Content === 'Empty'
        const list = countries.slice(0, c.count ?? 8)
        return (
          <InputListbox
            searchBar={on(c, 'showSearchBar') ? { ...search, defaultValue: empty ? 'Swemsneniegneig' : undefined } : undefined}
            placeholder="No available results"
            options={empty ? undefined : list.map((o) => <InputListboxOption key={o.value} selectValue={o.label} countryCode={o.countryCode} flag={{}} />)}
          />
        )
      },
    },
    'Input/Listbox/Option': {
      page: 'Form & inputs',
      render: (c) => (
        <InputListboxOption
          selectValue="SelectValue"
          countryCode={on(c, 'showCountryCode') ? '(+44)' : undefined}
          flag={on(c, 'showFlag') ? {} : undefined}
          selected={c.state === 'Selected'}
          disabled={disabled(c)}
        />
      ),
    },
    'Input/Listbox/Search': {
      page: 'Form & inputs',
      render: (c) => (
        <InputListboxSearch search="Search" placeholder={text(c, 'placeholder', 'Search..')} defaultValue={c.textProp === 'userInput' ? c.text : undefined} />
      ),
    },
  },
}
